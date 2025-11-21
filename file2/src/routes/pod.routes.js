// POD (Proof of Delivery) Routes - Using Google Gemini Vision
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const { PrismaClient } = require('@prisma/client');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { authenticateToken, requireRole } = require('../middleware/auth.middleware');

const prisma = new PrismaClient();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = process.env.UPLOAD_DIR || './uploads';
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      cb(null, uploadDir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'pod-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// All POD routes require authentication
router.use(authenticateToken);

// Helper: Get mime type from file extension
function getMimeType(filename) {
  const ext = path.extname(filename).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp'
  };
  return mimeTypes[ext] || 'image/jpeg';
}

// Helper: Analyze POD with Gemini Vision API
async function analyzePODWithAI(imagePath) {
  try {
    // Read image and convert to base64
    const imageBuffer = await fs.readFile(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const mimeType = getMimeType(imagePath);

    const prompt = `You are an AI assistant specialized in reading and extracting data from Proof of Delivery (POD) documents in the logistics industry.

Analyze this POD image and extract the following information:

1. LR Number (Lorry Receipt Number) - Usually a unique identifier
2. Delivery Date - The date when delivery was made
3. Customer Name - The receiving party/company name
4. Signature Present - Is there a signature? (Yes/No/Unclear)
5. Stamp Present - Is there a company stamp? (Yes/No/Unclear)
6. Damage/Shortage Notes - Any handwritten notes about damaged goods, shortages, or issues
7. Goods Description - What items were delivered (if visible)
8. Quantity - Number of items/packages delivered (if visible)

Important: If any field is unclear or not visible, mark it as "Not visible". For Signature/Stamp, be confident. Return data in clean JSON format.

Return ONLY a JSON object (no markdown, no code blocks):
{"lr_number":"value or Not visible","delivery_date":"value or Not visible","customer_name":"value or Not visible","signature_present":"Yes/No/Unclear","stamp_present":"Yes/No/Unclear","damage_notes":"value or None","goods_description":"value or Not visible","quantity":"value or Not visible","confidence_score":"High/Medium/Low","additional_observations":"details"}`;

    // Use Gemini Pro Vision model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    let responseText = response.text();

    // Clean up response (remove markdown if present)
    if (responseText.includes("```json")) {
      responseText = responseText.split("```json")[1].split("```")[0].trim();
    } else if (responseText.includes("```")) {
      responseText = responseText.split("```")[1].split("```")[0].trim();
    }

    const extractedData = JSON.parse(responseText);
    return { success: true, data: extractedData };

  } catch (error) {
    console.error('AI analysis error:', error);
    return {
      success: false,
      error: error.message,
      data: null
    };
  }
}

// POST /api/pods/upload - Upload POD
router.post('/upload', upload.single('pod_image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file provided' });
    }

    const { tripId } = req.body;
    if (!tripId) {
      await fs.unlink(req.file.path);
      return res.status(400).json({ success: false, message: 'Trip ID is required' });
    }

    const trip = await prisma.trip.findUnique({ where: { id: tripId }, include: { pod: true } });
    if (!trip) {
      await fs.unlink(req.file.path);
      return res.status(404).json({ success: false, message: 'Trip not found' });
    }

    if (req.user.role === 'DRIVER' && trip.driverId !== req.user.id) {
      await fs.unlink(req.file.path);
      return res.status(403).json({ success: false, message: 'You can only upload POD for your own trips' });
    }

    if (trip.pod) {
      await fs.unlink(req.file.path);
      return res.status(400).json({ success: false, message: 'POD already exists for this trip' });
    }

    console.log('🤖 Analyzing POD with Gemini AI...');
    const aiResult = await analyzePODWithAI(req.file.path);
    if (!aiResult.success) console.error('AI analysis failed:', aiResult.error);

    const extractedData = aiResult.data || {};

    const pod = await prisma.pOD.create({
      data: {
        tripId,
        imageUrl: `/uploads/${req.file.filename}`,
        imageFilename: req.file.filename,
        extractedLrNumber: extractedData.lr_number,
        extractedDate: extractedData.delivery_date,
        extractedCustomer: extractedData.customer_name,
        extractedGoods: extractedData.goods_description,
        extractedQuantity: extractedData.quantity,
        signaturePresent: extractedData.signature_present,
        stampPresent: extractedData.stamp_present,
        damageNotes: extractedData.damage_notes,
        additionalNotes: extractedData.additional_observations,
        confidenceScore: extractedData.confidence_score,
        status: 'PENDING'
      },
      include: {
        trip: {
          include: {
            customer: true,
            driver: { select: { id: true, name: true, email: true, phone: true } }
          }
        }
      }
    });

    await prisma.trip.update({ where: { id: tripId }, data: { status: 'POD_SUBMITTED' } });

    res.status(201).json({
      success: true,
      message: 'POD uploaded and analyzed successfully',
      data: { pod, aiAnalysis: aiResult.success ? 'completed' : 'failed' }
    });

  } catch (error) {
    if (req.file) {
      try { await fs.unlink(req.file.path); } catch (e) {}
    }
    console.error('Upload POD error:', error);
    res.status(500).json({ success: false, message: 'Failed to upload POD', error: error.message });
  }
});

// GET /api/pods - List all PODs
router.get('/', async (req, res) => {
  try {
    const { status, tripId, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const where = {};
    if (status) where.status = status;
    if (tripId) where.tripId = tripId;

    const [pods, total] = await Promise.all([
      prisma.pOD.findMany({
        where, skip, take: parseInt(limit), orderBy: { submittedAt: 'desc' },
        include: {
          trip: {
            include: {
              customer: { select: { id: true, name: true } },
              driver: { select: { id: true, name: true, email: true } }
            }
          },
          verifiedBy: { select: { id: true, name: true, email: true } }
        }
      }),
      prisma.pOD.count({ where })
    ]);

    res.json({
      success: true,
      data: { pods, pagination: { page: parseInt(page), limit: parseInt(limit), total, totalPages: Math.ceil(total / parseInt(limit)) } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch PODs', error: error.message });
  }
});

// GET /api/pods/:id - Get single POD
router.get('/:id', async (req, res) => {
  try {
    const pod = await prisma.pOD.findUnique({
      where: { id: req.params.id },
      include: {
        trip: {
          include: {
            customer: true,
            driver: { select: { id: true, name: true, email: true, phone: true } }
          }
        },
        verifiedBy: { select: { id: true, name: true, email: true } }
      }
    });
    if (!pod) return res.status(404).json({ success: false, message: 'POD not found' });
    res.json({ success: true, data: { pod } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch POD', error: error.message });
  }
});

// PATCH /api/pods/:id/approve - Approve POD
router.patch('/:id/approve', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  try {
    const { verificationNotes } = req.body;
    const pod = await prisma.pOD.findUnique({ where: { id: req.params.id }, include: { trip: true } });
    if (!pod) return res.status(404).json({ success: false, message: 'POD not found' });
    if (pod.status !== 'PENDING' && pod.status !== 'FLAGGED') {
      return res.status(400).json({ success: false, message: `Cannot approve POD with status: ${pod.status}` });
    }

    const updatedPod = await prisma.pOD.update({
      where: { id: req.params.id },
      data: { status: 'APPROVED', verifiedById: req.user.id, verifiedAt: new Date(), verificationNotes },
      include: { trip: { include: { customer: true, driver: { select: { id: true, name: true } } } } }
    });

    await prisma.trip.update({ where: { id: pod.tripId }, data: { status: 'VERIFIED', completedAt: new Date() } });
    res.json({ success: true, message: 'POD approved successfully', data: { pod: updatedPod } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to approve POD', error: error.message });
  }
});

// PATCH /api/pods/:id/reject - Reject POD
router.patch('/:id/reject', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  try {
    const { verificationNotes } = req.body;
    if (!verificationNotes) return res.status(400).json({ success: false, message: 'Verification notes required when rejecting' });

    const pod = await prisma.pOD.findUnique({ where: { id: req.params.id } });
    if (!pod) return res.status(404).json({ success: false, message: 'POD not found' });

    const updatedPod = await prisma.pOD.update({
      where: { id: req.params.id },
      data: { status: 'REJECTED', verifiedById: req.user.id, verifiedAt: new Date(), verificationNotes }
    });

    await prisma.trip.update({ where: { id: pod.tripId }, data: { status: 'DELIVERED' } });
    res.json({ success: true, message: 'POD rejected', data: { pod: updatedPod } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reject POD', error: error.message });
  }
});

module.exports = router;
