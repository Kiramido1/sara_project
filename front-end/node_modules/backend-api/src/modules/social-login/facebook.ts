import { Router } from 'express';
import passport from '../../auth/passport-facebook';

const router = Router();

// Kick off OAuth flow
router.get('/auth/facebook',
  passport.authenticate('facebook', { scope: ['email'] })
);

// Callback must match FB_CALLBACK_URL exactly
router.get('/auth/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/auth?error=facebook' }),
  async (req: any, res) => {
    // Issue your JWT + set cookie (HTTP-only)
    // Replace with your existing token service
    const jwt = 'FAKE_JWT_REPLACE_ME';

    res.cookie(process.env.COOKIE_NAME || 'access_token', jwt, {
      httpOnly: true,
      sameSite: 'lax',
      secure: true, // because we're on https via ngrok
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Redirect back to frontend (can pick from FRONTEND_ORIGIN)
    const redirect = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173') + '/dashboard';
    return res.redirect(302, redirect);
  }
);

export default router;

