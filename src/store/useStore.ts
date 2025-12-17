import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TravelPlan } from '../services/llmService';

interface StoreState {
    savedPlans: TravelPlan[];
    savePlan: (plan: TravelPlan) => void;
    removePlan: (id: string) => void;
    isSaved: (id: string) => boolean;
}

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            savedPlans: [],
            savePlan: (plan) => set((state) => {
                if (state.savedPlans.some(p => p.id === plan.id)) return state;
                return { savedPlans: [...state.savedPlans, plan] };
            }),
            removePlan: (id) => set((state) => ({
                savedPlans: state.savedPlans.filter((p) => p.id !== id),
            })),
            isSaved: (id) => get().savedPlans.some((p) => p.id === id),
        }),
        {
            name: 'travel-planner-storage',
        }
    )
);
