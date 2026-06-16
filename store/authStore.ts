import { create } from 'zustand';

interface AuthState {
    userID: string;
    email: string;
    userName: string;

    setUserID: (userID: string) => void;
    setEmail: (email: string) => void;
    setUserName: (userName: string) => void;

    clearStore: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    userID: '',
    email: '',
    userName: '',

    setUserID: (userID: string) => set({ userID }),
    setEmail: (email: string) => set({ email }),
    setUserName: (userName: string) => set({ userName }),

    clearStore: () => {
        set({
            userID: '',
            email: '',
            userName: 'Không xác định',
        });
        localStorage.removeItem('accessToken');
    },
}));
