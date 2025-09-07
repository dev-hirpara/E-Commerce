import { User } from '../types';

export const generateToken = (user: User): string => {
  // Simple JWT simulation using btoa (browser-compatible)
  const payload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
  };
  
  return btoa(JSON.stringify(payload));
};

export const verifyToken = (token: string): any => {
  try {
    const payload = JSON.parse(atob(token));
    
    if (payload.exp < Date.now()) {
      return null; // Token expired
    }
    
    return payload;
  } catch {
    return null;
  }
};

export const getStoredUsers = (): User[] => {
  const users = localStorage.getItem('ecommerce_users');
  return users ? JSON.parse(users) : [];
};

export const storeUser = (user: User): void => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem('ecommerce_users', JSON.stringify(users));
};

export const findUser = (email: string, password: string): User | null => {
  const users = getStoredUsers();
  return users.find(u => u.email === email && u.password === password) || null;
};

export const userExists = (email: string): boolean => {
  const users = getStoredUsers();
  return users.some(u => u.email === email);
};
