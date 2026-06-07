import { BaseVaultItem, Collection, AppNotification, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  uid: 'alex-user-id',
  name: 'Alex',
  email: 'alex.recall@gmail.com',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
  createdAt: 1780512000000, // June 2026
  plan: 'free',
  theme: 'light',
  colorTheme: 'purple'
};

export const INITIAL_COLLECTIONS: Collection[] = [];

export const INITIAL_VAULT_ITEMS: BaseVaultItem[] = [];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [];
