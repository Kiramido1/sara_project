import passport from 'passport';
import { Strategy as FacebookStrategy, Profile } from 'passport-facebook';
import { Request } from 'express';

const {
  FB_APP_ID = '',
  FB_APP_SECRET = '',
  FB_CALLBACK_URL = '',
} = process.env;

if (!FB_APP_ID || !FB_APP_SECRET || !FB_CALLBACK_URL) {
  console.warn('[FB] Missing FB_APP_ID/SECRET/CALLBACK_URL in .env');
}

passport.serializeUser((user: any, done) => done(null, user));
passport.deserializeUser((obj: any, done) => done(null, obj));

// Only configure Facebook strategy if credentials are provided
if (FB_APP_ID && FB_APP_SECRET && FB_CALLBACK_URL && 
    FB_APP_ID !== 'REPLACE_ME' && FB_APP_SECRET !== 'REPLACE_ME') {
  passport.use(new FacebookStrategy(
    {
      clientID: FB_APP_ID,
      clientSecret: FB_APP_SECRET,
      callbackURL: FB_CALLBACK_URL,
      profileFields: ['id','displayName','emails'],
      passReqToCallback: true,
      enableProof: true,
    },
  async (req: Request, accessToken: string, refreshToken: string, profile: Profile, done) => {
    try {
      // Map or upsert user in DB here; for now just pass minimal info
      const email = profile.emails?.[0]?.value ?? '';
      const user = {
        provider: 'facebook',
        providerId: profile.id,
        name: profile.displayName,
        email,
        accessToken,
      };
      return done(null, user);
    } catch (e) {
      return done(e as any);
    }
  }
  ));
} else {
  console.warn('[FB] Facebook OAuth not configured - set FB_APP_ID and FB_APP_SECRET in .env');
}

export default passport;
