import { createStore } from "zustand/vanilla";
import type { Settings } from "@/types";

const initialSettings: Settings = {
  monthlyGrossIncome: 0,
  birthDate: "",
  citizenshipStatus: "citizen",
};

/**
 * CPF Store State interface
 */
export interface CpfState {
  settings: Settings;
}

/**
 * CPF Store Actions interface
 */
export interface CpfActions {
  setIncome: (monthlyGrossIncome: number) => void;
  setBirthDate: (birthDate: string) => void;
  setCitizenshipStatus: (
    citizenshipStatus: Settings["citizenshipStatus"],
  ) => void;
}

/**
 * Full CPF Store type combining state and actions
 */
export type CpfStore = CpfState & CpfActions;

/**
 * Create the CPF Zustand store.
 *
 * Uses createStore from zustand/vanilla for Next.js compatibility. The store
 * lives in memory only: inputs are shared across routes and reset on reload.
 */
export const createCpfStore = () => {
  return createStore<CpfStore>()((set) => ({
    settings: initialSettings,

    setIncome: (monthlyGrossIncome) =>
      set((state) => ({
        settings: { ...state.settings, monthlyGrossIncome },
      })),

    setBirthDate: (birthDate) =>
      set((state) => ({
        settings: { ...state.settings, birthDate },
      })),

    setCitizenshipStatus: (citizenshipStatus) =>
      set((state) => ({
        settings: { ...state.settings, citizenshipStatus },
      })),
  }));
};

/**
 * Type for the store creator function
 */
export type CreateCpfStore = typeof createCpfStore;
