// Database Seed Script - Sample Data for Testing
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...\n');

  // Create Users
  console.log('Creating users...');
  const adminPassword = await bcrypt.hash('admin123', 10);
  const driverPassword = await bcrypt.hash('driver123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@poddigitizer.com' },
    update: {},
    create: {
      email: 'admin@poddigitizer.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
      phone: '+91-9876543210'
    }
  });

  const driver1 = await prisma.user.upsert({
    where: { email: 'raju@poddigitizer.com' },
    update: {},
    create: {
      email: 'raju@poddigitizer.com',
      password: driverPassword,
      name: 'Raju Kumar',
      role: 'DRIVER',
      phone: '+91-9876543211'
    }
  });

  const driver2 = await prisma.user.upsert({
    where: { email: 'vijay@poddigitizer.com' },
    update: {},
    create: {
      email: 'vijay@poddigitizer.com',
      password: driverPassword,
      name: 'Vijay Singh',
      role: 'DRIVER',
      phone: '+91-9876543212'
    }
  });

  console.log('✅ Users created\n');

  // Create Customers
  console.log('Creating customers...');
  const customer1 = await prisma.customer.upsert({
    where: { id: '1' },
    update: {},
    create: {
      id: '1',
      name: 'ABC Corporation',
      email: 'orders@abccorp.com',
      phone: '+91-22-12345678',
      address: 'Mumbai, Maharashtra',
      gstin: '27AAAAA0000A1Z5'
    }
  });

  const customer2 = await prisma.customer.upsert({
    where: { id: '2' },
    update: {},
    create: {
      id: '2',
      name: 'XYZ Industries',
      email: 'logistics@xyzind.com',
      phone: '+91-11-98765432',
      address: 'New Delhi',
      gstin: '07BBBBB0000B1Z6'
    }
  });

  const customer3 = await prisma.customer.upsert({
    where: { id: '3' },
    update: {},
    create: {
      id: '3',
      name: 'Tech Solutions Pvt Ltd',
      email: 'purchase@techsol.com',
      phone: '+91-80-55667788',
      address: 'Bangalore, Karnataka'
    }
  });

  console.log('✅ Customers created\n');

  // Create Sample Trips
  console.log('Creating sample trips...');
  
  const trip1 = await prisma.trip.create({
    data: {
      lrNumber: 'LR-2024-001',
      customerId: customer1.id,
      customerName: customer1.name,
      driverId: driver1.id,
      driverName: driver1.name,
      goodsDescription: 'Steel Pipes - 50 units',
      quantity: '50',
      fromLocation: 'Pune, Maharashtra',
      toLocation: 'Mumbai, Maharashtra',
      status: 'ASSIGNED',
      createdById: admin.id
    }
  });

  const trip2 = await prisma.trip.create({
    data: {
      lrNumber: 'LR-2024-002',
      customerId: customer2.id,
      customerName: customer2.name,
      driverId: driver2.id,
      driverName: driver2.name,
      goodsDescription: 'Electronics - 100 boxes',
      quantity: '100',
      fromLocation: 'Delhi',
      toLocation: 'Jaipur, Rajasthan',
      status: 'IN_TRANSIT',
      createdById: admin.id
    }
  });

  const trip3 = await prisma.trip.create({
    data: {
      lrNumber: 'LR-2024-003',
      customerId: customer3.id,
      customerName: customer3.name,
      driverId: driver1.id,
      driverName: driver1.name,
      goodsDescription: 'Computer Hardware - 30 packages',
      quantity: '30',
      fromLocation: 'Bangalore',
      toLocation: 'Chennai, Tamil Nadu',
      status: 'DELIVERED',
      createdById: admin.id,
      deliveredAt: new Date()
    }
  });

  console.log('✅ Trips created\n');

  console.log('=' .repeat(60));
  console.log('🎉 Database seeded successfully!\n');
  console.log('📋 Test Accounts Created:');
  console.log('');
  console.log('   🔐 Admin Account:');
  console.log('      Email: admin@poddigitizer.com');
  console.log('      Password: admin123');
  console.log('');
  console.log('   🚚 Driver Account 1:');
  console.log('      Email: raju@poddigitizer.com');
  console.log('      Password: driver123');
  console.log('');
  console.log('   🚚 Driver Account 2:');
  console.log('      Email: vijay@poddigitizer.com');
  console.log('      Password: driver123');
  console.log('');
  console.log('📦 Sample Data Created:');
  console.log(`   - 3 Users (1 Admin, 2 Drivers)`);
  console.log(`   - 3 Customers`);
  console.log(`   - 3 Sample Trips`);
  console.log('');
  console.log('🚀 You can now log in to the admin dashboard!');
  console.log('=' .repeat(60));
  console.log('');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
