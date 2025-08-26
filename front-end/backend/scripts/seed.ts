import dotenv from 'dotenv';
import { connectDB, disconnectDB } from '../src/config/db';
import User from '../src/models/User';
import { hashPassword } from '../src/modules/auth/service';

dotenv.config();

const seedUsers = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Array of users to create
    const usersToCreate = [
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@example.com',
        phone: '+1234567890',
        password: 'Admin@123',
        role: 'admin',
      },
      {
        firstName: 'Store',
        lastName: 'Owner',
        email: 'store@example.com',
        phone: '+1234567891',
        password: 'Store@123',
        role: 'store_owner',
      },
      {
        firstName: 'Agent',
        lastName: 'User',
        email: 'agent@example.com',
        phone: '+1234567892',
        password: 'Agent@123',
        role: 'agent',
      },
      {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        phone: '+1234567893',
        password: 'Test@123',
        role: 'store_owner',
      }
    ];

    console.log('🌱 Starting user seeding process...');

    for (const userData of usersToCreate) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        
        if (existingUser) {
          console.log(`✅ User ${userData.email} already exists`);
          continue;
        }
        
        // Create password hash
        const passwordHash = await hashPassword(userData.password);
        
        // Create user
        const newUser = new User({
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          passwordHash,
          role: userData.role,
          isActive: true,
          isEmailVerified: true,
        });
        
        await newUser.save();
        
        console.log(`✅ User ${userData.email} created successfully`);
        console.log(`   Role: ${userData.role}`);
        console.log(`   Password: ${userData.password}`);
        
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error);
      }
    }
    
    console.log('\n🎉 User seeding completed!');
    console.log('\n📋 Test Accounts:');
    console.log('Admin: admin@example.com / Admin@123');
    console.log('Store Owner: store@example.com / Store@123');
    console.log('Agent: agent@example.com / Agent@123');
    console.log('Test User: test@example.com / Test@123');
    
  } catch (error) {
    console.error('❌ Seed error:', error);
  } finally {
    await disconnectDB();
  }
};

// Run seed if this file is executed directly
if (require.main === module) {
  seedUsers();
}
