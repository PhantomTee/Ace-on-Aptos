import { create } from 'zustand';

interface WalletState {
  address: string | null;
  balance: number;
  isAuthenticated: boolean;
  role: 'VIEWER' | 'CREATOR' | null;
  setWallet: (address: string, balance: number, role: 'VIEWER' | 'CREATOR') => void;
  updateBalance: (newBalance: number) => void;
  logout: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  address: null,
  balance: 0,
  isAuthenticated: false,
  role: null,
  setWallet: (address, balance, role) => set({ address, balance, role, isAuthenticated: true }),
  updateBalance: (newBalance) => set({ balance: newBalance }),
  logout: () => set({ address: null, balance: 0, role: null, isAuthenticated: false }),
}));
