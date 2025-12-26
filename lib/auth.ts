import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is missing. Define it in environment variables.');
}

export { JWT_SECRET };

export interface AdminUser {
  id: string;
  email: string;
  role: 'ADMIN';
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: AdminUser): string {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET as string,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): AdminUser | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET as string) as AdminUser;
    return decoded;
  } catch (error) {
    return null;
  }
}

export async function authenticateAdmin(email: string, password: string): Promise<AdminUser | null> {
  try {
    const user = await prisma.user.findUnique({
      where: { email, role: 'ADMIN' },
    });

    if (!user) return null;

    const isValid = await verifyPassword(password, user.password || '');
    if (!isValid) return null;

    return {
      id: user.id,
      email: user.email,
      role: user.role as 'ADMIN',
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

export async function createAdminUser(email: string, password: string): Promise<AdminUser> {
  const hashedPassword = await hashPassword(password);
  
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: true,
    },
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role as 'ADMIN',
  };
}