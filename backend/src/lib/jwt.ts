import jwt from 'jsonwebtoken';

// WARNING: change this in production!
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface UserPayload {
  email: string;
  iat?: number;
  exp?: number;
}

export function generateToken(email: string): string {
  const payload: UserPayload = { email };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): UserPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
    return decoded;
  } catch (error) {
    // invalid or expired token
    return null;
  }
}

// httpOnly prevents JS access, secure should be true in production
export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false,
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

export const AUTH_COOKIE_NAME = 'auth-token';
