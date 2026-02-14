import express, { Request, Response } from 'express';
import { Resend } from 'resend';
import { verificationCodes } from '../lib/codeStorage';
import { generateToken, AUTH_COOKIE_NAME, COOKIE_OPTIONS } from '../lib/jwt';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = express.Router();

// TODO: move this to a config file maybe?
function getResendClient() {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }
  return new Resend(process.env.RESEND_API_KEY);
}

// generates 6-digit code
function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

router.post('/send-code', async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email is required' });
    }

    const code = generateCode();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 min expiry

    verificationCodes.set(email.toLowerCase(), { code, expiresAt });
    console.log(`Sending verification code to ${email}`);

    const resend = getResendClient();
    
    if (!resend) {
      console.error('Resend API key not configured');
      return res.status(500).json({ error: 'Email service not configured' });
    }

    try {
      const { data, error } = await resend.emails.send({
        from: 'TalentMatch <onboarding@resend.dev>',
        to: email,
        subject: 'Your TalentMatch Verification Code',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #0d9488; margin: 0;">TalentMatch</h1>
            </div>
            <h2 style="color: #111827; margin-bottom: 20px;">Welcome to TalentMatch!</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.5; margin-bottom: 30px;">
              Thank you for signing up. To verify your email address, please use the following verification code:
            </p>
            <div style="background: #f3f4f6; padding: 30px; text-align: center; border-radius: 12px; margin: 30px 0;">
              <div style="color: #0d9488; font-size: 48px; font-weight: bold; letter-spacing: 12px; font-family: 'Courier New', monospace;">
                ${code}
              </div>
            </div>
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5; margin-top: 30px;">
              This code will expire in 10 minutes. If you didn't request this code, you can safely ignore this email.
            </p>
            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                © 2026 TalentMatch. All rights reserved.
              </p>
            </div>
          </div>
        `,
      });

      if (error) {
        console.error('Resend error:', error);
        return res.status(500).json({ error: 'Failed to send email', details: error });
      }

      console.log('Email sent via Resend:', data);
      res.json({ success: true, message: 'Verification code sent successfully' });
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      return res.status(500).json({ error: 'Failed to send verification email' });
    }
  } catch (error) {
    console.error('Error in send-code:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

router.post('/verify-code', async (req: Request, res: Response) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({ error: 'Email and code are required' });
    }

    const normalizedEmail = email.toLowerCase().trim(); // just in case there's whitespace
    const stored = verificationCodes.get(normalizedEmail);

    if (!stored) {
      return res.status(404).json({
        error: 'No verification code found. Please request a new code.',
      });
    }

    if (Date.now() > stored.expiresAt) {
      verificationCodes.delete(normalizedEmail);
      return res.status(400).json({
        error: 'Verification code has expired. Please request a new code.',
      });
    }

    if (stored.code !== code) {
      return res.status(400).json({
        error: 'Invalid verification code. Please check and try again.',
      });
    }

    // Clean up used code
    verificationCodes.delete(normalizedEmail);
    console.log('Verified:', email);

    const token = generateToken(normalizedEmail);
    res.cookie(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);

    return res.json({
      success: true,
      message: 'Email verified successfully',
      user: { email: normalizedEmail },
    });
  } catch (error) {
    console.error('verify-code failed:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Get current authenticated user
router.get('/me', authenticate, async (req: AuthRequest, res: Response) => {
  return res.json({
    success: true,
    user: { email: req.user!.email },
  });
});

router.post('/logout', async (req: Request, res: Response) => {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });

  // console.log('logout called');
  return res.json({ success: true, message: 'Logged out successfully' });
});

export default router;
