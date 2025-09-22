import { create } from "zustand";
import { Portfolio } from "@/types/portfolio";

interface PortfolioState {
  portfolios: Portfolio[];
  addPortfolio: (portfolio: Portfolio) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolios: [],
  addPortfolio: (portfolio) =>
    set((state) => ({
      portfolios: [...state.portfolios, portfolio],
    })),
}));
