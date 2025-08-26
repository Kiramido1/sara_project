import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

// Extend Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      };
    }
  }
}

// Verify JWT token from cookie
export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cookieName = process.env.COOKIE_NAME || 'access_token';
    const token = req.cookies[cookieName];
    
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    
    // Verify JWT token
    const secret = process.env.JWT_SECRET || 'fallback_secret_key';
    const decoded = jwt.verify(token, secret) as { id: string; role: string };
    
    // Check if user still exists in database
    const user = await User.findById(decoded.id).select('_id role');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    
    // Attach user data to request
    req.user = {
      id: user._id.toString(),
      role: user.role,
    };
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Role-based authorization middleware
export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Insufficient permissions' });
    }
    
    next();
  };
};
