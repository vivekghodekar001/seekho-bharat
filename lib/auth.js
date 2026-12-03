import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { prisma, dbConfigured } from './prisma';
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || 'dev-only-change-me');
export async function createSession(user){
  const token = await new SignJWT({ sub:user.id, email:user.email, role:user.role, name:user.name }).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret());
  cookies().set('sb_session', token, { httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV==='production', path:'/', maxAge:60*60*24*7 });
}
export async function clearSession(){ cookies().delete('sb_session'); }
export async function getSession(){
  const token = cookies().get('sb_session')?.value; if(!token) return null;
  try { const { payload } = await jwtVerify(token, secret()); return payload; } catch { return null; }
}
export async function requireUser(){
  const session = await getSession(); if(!session || !dbConfigured()) return null;
  return prisma.user.findUnique({ where:{id:session.sub} });
}
export async function requireAdmin(){
  const user = await requireUser(); return user?.role === 'ADMIN' ? user : null;
}
