import { create } from 'zustand';
import api from '@/lib/api';

interface PlanState {
  plans: any[];
  searchQuery: string;
  filter: 'all' | 'critical' | 'analyzed';
  loading: boolean;
  setSearchQuery: (query: string) => void;
  setFilter: (filter: 'all' | 'critical' | 'analyzed') => void;
  fetchPlans: () => Promise<void>;
  deletePlan: (id: string) => Promise<void>;
  filteredPlans: () => any[];
}

export const usePlanStore = create<PlanState>((set, get) => ({
  plans: [],
  searchQuery: '',
  filter: 'all',
  loading: false,
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  setFilter: (filter: 'all' | 'critical' | 'analyzed') => set({ filter }),
  fetchPlans: async () => {
    set({ loading: true });
    try {
      const res = await api.get('/plans');
      set({ plans: res.data, loading: false });
    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  },
  deletePlan: async (id: string) => {
    try {
      await api.delete(`/plans/${id}`);
      const plans = get().plans.filter((p) => p.id !== id);
      set({ plans });
    } catch (err) {
       alert("Error deleting plan.");
    }
  },
  filteredPlans: () => {
     const { plans, searchQuery, filter } = get();
     let results = [...plans];

     if (searchQuery) {
        results = results.filter(p => p.fileName.toLowerCase().includes(searchQuery.toLowerCase()));
     }

     if (filter === 'critical') {
        results = results.filter(p => p.analysisResult?.issues?.some((i: any) => i.severity === 'high'));
     } else if (filter === 'analyzed') {
        results = results.filter(p => p.status === 'analyzed');
     }

     return results;
  }
}));
