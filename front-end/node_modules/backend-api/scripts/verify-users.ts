import dotenv from 'dotenv';
import { connectDB, disconnectDB } from '../src/config/db';
import User from '../src/models/User';

dotenv.config();

const verifyUsers = async () => {
  try {
    // Connect to database
    await connectDB();
    
    console.log('🔍 Verifying users in database...');
    
    // Find all users
    const users = await User.find({}).select('-passwordHash');
    
    if (users.length === 0) {
      console.log('❌ No users found in database');
      return;
    }
    
    console.log(`✅ Found ${users.length} users in database:`);
    
    users.forEach((user, index) => {
      console.log(`\n${index + 1}. User Details:`);
      console.log(`   ID: ${user._id}`);
      console.log(`   Name: ${user.firstName} ${user.lastName}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Active: ${user.isActive}`);
      console.log(`   Email Verified: ${user.isEmailVerified}`);
      console.log(`   Created: ${user.createdAt}`);
      console.log(`   Last Updated: ${user.updatedAt}`);
    });
    
    // Check specific users
    console.log('\n🔍 Checking specific test accounts:');
    
    const testEmails = [
      'admin@example.com',
      'store@example.com', 
      'agent@example.com',
      'test@example.com'
    ];
    
    for (const email of testEmails) {
      const user = await User.findOne({ email }).select('-passwordHash');
      if (user) {
        console.log(`✅ ${email} - Found (Role: ${user.role})`);
      } else {
        console.log(`❌ ${email} - Not found`);
      }
    }
    
  } catch (error) {
    console.error('❌ Error verifying users:', error);
  } finally {
    await disconnectDB();
  }
};

// Run if this file is executed directly
if (require.main === module) {
  verifyUsers();
}
