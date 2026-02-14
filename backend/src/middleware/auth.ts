import { Request, Response, NextFunction } from 'express';
import { verifyToken, AUTH_COOKIE_NAME } from '../lib/jwt';

export interface AuthRequest extends Request {
  user?: {
    email: string;
  };
}

// JWT auth middleware - checks httpOnly cookie
export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const token = req.cookies[AUTH_COOKIE_NAME];

    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = verifyToken(token);

    if (!user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.user = { email: user.email };
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({ error: 'Authentication failed' });
  }
}
