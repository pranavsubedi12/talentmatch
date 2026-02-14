import { redirect } from 'next/navigation';

export async function checkAuth(): Promise<boolean> {
  try {
    const response = await fetch('http://localhost:3001/api/auth/me', {
      method: 'GET',
      credentials: 'include', // Important: send cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response.ok;
  } catch (error) {
    console.error('Auth check failed:', error);
    return false;
  }
}

// For use in server components
export async function requireAuth() {
  const isAuthenticated = await checkAuth();
  if (!isAuthenticated) {
    redirect('/candidate?login=true');
  }
}
