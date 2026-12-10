import { cookies } from 'next/headers';
import { jwtVerify, SignJWT } from 'jose';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';

const COOKIE = 'vm_session';
const secret = () => {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error('AUTH_SECRET must be set to at least 32 characters.');
  return new TextEncoder().encode(value);
};

export type SessionUser = { id: string; phone: string; name: string; role: Role };
export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ phone: user.phone, name: user.name, role: user.role })
    .setProtectedHeader({ alg: 'HS256' }).setSubject(user.id).setIssuedAt().setExpirationTime('7d').sign(secret());
  cookies().set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function getSession(): Promise<SessionUser | null> {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub) return null;
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) return null;
    return { id: user.id, phone: user.phone, name: user.name, role: user.role };
  } catch { return null; }
}
export async function requireRole(roles: Role[]) {
  const user = await getSession();
  if (!user) return { user: null, response: Response.json({ error: 'Authentication required.' }, { status: 401 }) };
  if (!roles.includes(user.role)) return { user: null, response: Response.json({ error: 'You do not have permission for this action.' }, { status: 403 }) };
  return { user, response: null };
}
