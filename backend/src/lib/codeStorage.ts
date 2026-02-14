// TODO: use Redis for production - this will lose codes on restart
export const verificationCodes = new Map<string, { code: string; expiresAt: number }>();
