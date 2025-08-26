import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Response } from 'express';
import { config } from '../../config/env';
import User, { IUser } from '../../models/User';
import { createLogger } from '../../utils/logger';

const logger = createLogger('auth-service');

// Security constants
const SALT_ROUNDS = 12; // Increased from 10 for better security
const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_DURATION = 2 * 60 * 60 * 1000; // 2 hours in milliseconds
const JWT_REFRESH_THRESHOLD = 24 * 60 * 60 * 1000; // 24 hours

// Rate limiting store (in production, use Redis)
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();

// Password hashing with enhanced security
export const hashPassword = async (plainPassword: string): Promise<string> => {
  try {
    return await bcrypt.hash(plainPassword, SALT_ROUNDS);
  } catch (error) {
    logger.error('Password hashing failed:', error);
    throw new Error('Password processing failed');
  }
};

// Password comparison with timing attack protection
export const comparePassword = async (plainPassword: string, hashedPassword: string): Promise<boolean> => {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    logger.error('Password comparison failed:', error);
    return false;
  }
};

// JWT token generation with enhanced security
export const signToken = (payload: { id: string; role: string; version?: number }): string => {
  try {
    const secret = config.JWT_SECRET;
    const expiresIn = config.JWT_EXPIRES_IN;
    
    return jwt.sign(payload, secret, { 
      expiresIn,
      issuer: 'sara-api',
      audience: 'sara-client',
      algorithm: 'HS256'
    });
  } catch (error) {
    logger.error('JWT signing failed:', error);
    throw new Error('Token generation failed');
  }
};

// JWT token verification
export const verifyToken = (token: string): any => {
  try {
    const secret = config.JWT_SECRET;
    return jwt.verify(token, secret, {
      issuer: 'sara-api',
      audience: 'sara-client',
      algorithms: ['HS256']
    });
  } catch (error) {
    logger.error('JWT verification failed:', error);
    throw new Error('Invalid token');
  }
};

// Set authentication cookie with enhanced security
export const setAuthCookie = (res: Response, token: string): void => {
  const cookieName = config.COOKIE_NAME;
  const isProduction = config.NODE_ENV === 'production';
  
  res.cookie(cookieName, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/',
    domain: isProduction ? undefined : undefined, // Set domain in production
  });
};

// Clear authentication cookie
export const clearAuthCookie = (res: Response): void => {
  const cookieName = config.COOKIE_NAME;
  
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: config.NODE_ENV === 'production',
    sameSite: config.NODE_ENV === 'production' ? 'strict' : 'lax',
    path: '/',
  });
};

// Rate limiting for login attempts
const checkRateLimit = (identifier: string): boolean => {
  const now = Date.now();
  const attempt = loginAttempts.get(identifier);
  
  if (!attempt) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Reset if more than 15 minutes have passed
  if (now - attempt.lastAttempt > 15 * 60 * 1000) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Check if too many attempts
  if (attempt.count >= 5) {
    return false;
  }
  
  attempt.count++;
  attempt.lastAttempt = now;
  return true;
};

// User registration with enhanced validation
export const registerUser = async (userData: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<IUser> => {
  try {
    const { firstName, lastName, email, phone, password } = userData;
    
    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        { phone }
      ]
    });
    
    if (existingUser) {
      if (existingUser.email.toLowerCase() === email.toLowerCase()) {
        throw new Error('Email already registered');
      }
      throw new Error('Phone number already registered');
    }
    
    // Hash password
    const passwordHash = await hashPassword(password);
    
    // Create user
    const user = new User({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      passwordHash,
      isActive: true,
      isEmailVerified: false,
    });
    
    const savedUser = await user.save();
    
    logger.info(`User registered successfully: ${savedUser.email}`);
    return savedUser;
  } catch (error) {
    logger.error('User registration failed:', error);
    throw error;
  }
};

// User login with enhanced security
export const loginUser = async (email: string, password: string): Promise<IUser> => {
  try {
    const identifier = email.toLowerCase();
    
    // Check rate limiting
    if (!checkRateLimit(identifier)) {
      throw new Error('Too many login attempts. Please try again later.');
    }
    
    // Find user
    const user = await User.findOne({ email: identifier, isActive: true });
    
    if (!user) {
      logger.warn(`Login attempt with non-existent email: ${identifier}`);
      throw new Error('Invalid email or password');
    }
    
    // Check if account is locked
    if (user.isLocked) {
      logger.warn(`Login attempt on locked account: ${identifier}`);
      throw new Error('Account is temporarily locked due to too many failed attempts');
    }
    
    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);
    
    if (!isPasswordValid) {
      // Increment login attempts
      await user.incrementLoginAttempts();
      logger.warn(`Failed login attempt for user: ${identifier}`);
      throw new Error('Invalid email or password');
    }
    
    // Reset login attempts on successful login
    await user.resetLoginAttempts();
    
    logger.info(`User logged in successfully: ${identifier}`);
    return user;
  } catch (error) {
    logger.error('User login failed:', error);
    throw error;
  }
};

// Alias for authenticateUser (for backward compatibility)
export const authenticateUser = loginUser;

// Get user by ID with validation
export const getUserById = async (userId: string): Promise<IUser | null> => {
  try {
    const user = await User.findById(userId).select('-passwordHash');
    return user;
  } catch (error) {
    logger.error('Get user by ID failed:', error);
    return null;
  }
};

// Update user profile
export const updateUserProfile = async (
  userId: string, 
  updateData: { firstName?: string; lastName?: string; phone?: string }
): Promise<IUser | null> => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-passwordHash');
    
    if (user) {
      logger.info(`User profile updated: ${user.email}`);
    }
    
    return user;
  } catch (error) {
    logger.error('Update user profile failed:', error);
    throw error;
  }
};

// Change password
export const changePassword = async (
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<boolean> => {
  try {
    const user = await User.findById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // Verify current password
    const isCurrentPasswordValid = await comparePassword(currentPassword, user.passwordHash);
    
    if (!isCurrentPasswordValid) {
      throw new Error('Current password is incorrect');
    }
    
    // Hash new password
    const newPasswordHash = await hashPassword(newPassword);
    
    // Update password
    user.passwordHash = newPasswordHash;
    await user.save();
    
    logger.info(`Password changed for user: ${user.email}`);
    return true;
  } catch (error) {
    logger.error('Change password failed:', error);
    throw error;
  }
};

// Deactivate user account
export const deactivateUser = async (userId: string): Promise<boolean> => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: false },
      { new: true }
    );
    
    if (user) {
      logger.info(`User account deactivated: ${user.email}`);
      return true;
    }
    
    return false;
  } catch (error) {
    logger.error('Deactivate user failed:', error);
    throw error;
  }
};

// Logout user (clear session data)
export const logoutUser = async (userId: string): Promise<boolean> => {
  try {
    // Update last logout time
    await User.findByIdAndUpdate(userId, { lastLogoutAt: new Date() });
    logger.info(`User logged out: ${userId}`);
    return true;
  } catch (error) {
    logger.error('Logout failed:', error);
    return false;
  }
};

// Get user profile
export const getUserProfile = async (userId: string): Promise<IUser | null> => {
  try {
    const user = await User.findById(userId).select('-passwordHash');
    return user;
  } catch (error) {
    logger.error('Get user profile failed:', error);
    return null;
  }
};
