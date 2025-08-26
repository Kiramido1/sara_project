import { Router } from 'express';
import { 
  register, 
  login, 
  logout, 
  getProfile,
  updateProfile,
  changeUserPassword,
  deactivateAccount,
  refreshToken
} from './controller';
import { requireAuth } from '../../middlewares/auth';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// Protected routes
router.get('/me', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);
router.put('/password', requireAuth, changeUserPassword);
router.delete('/account', requireAuth, deactivateAccount);
router.post('/refresh', requireAuth, refreshToken);

export default router;
