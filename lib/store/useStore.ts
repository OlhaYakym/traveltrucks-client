import { create } from "zustand";
import { Camper } from "@/lib/api/api";

interface Filters {
  location: string;
  equipment: string[];
  CamperType: string;
}

interface State {
  campers: Camper[];
  filters: Filters;
  page: number;

  setCampers: (campers: Camper[]) => void;
  addCampers: (campers: Camper[]) => void;
  clearCampers: () => void;

  setFilters: (filters: Filters) => void;
  setPage: (page: number) => void;
}

const useStore = create<State>((set) => ({
  campers: [],
  filters: { location: "", equipment: [], CamperType: "" },
  page: 1,

  setCampers: (campers) => set({ campers }),
  addCampers: (newCampers) =>
    set((state) => ({ campers: [...state.campers, ...newCampers] })),
  clearCampers: () => set({ campers: [] }),

  setFilters: (filters) => set({ filters }),
  setPage: (page) => set({ page }),
}));

export default useStore;
