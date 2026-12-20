import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useUserStore = create(
    persist(
        (set) => ({
            user: null,
            
            // Update user details
            setUser: (user) => set({
                user
            }),

            logout: () => {
                set({
                    user: null,
                });
            }
        }),
        {
            name: 'auth-storage'
        }
    )
);

export default useUserStore;