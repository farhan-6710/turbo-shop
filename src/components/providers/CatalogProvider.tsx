"use client";

import { createContext, ReactNode, useContext } from "react";
import { MakeSummary } from "@/lib/catalogTypes";

const CatalogContext = createContext<MakeSummary[]>([]);

/** Makes from the database, loaded once in the root layout, for the make picker, footer and "shop another make". */
export const CatalogProvider = ({ makes, children }: { makes: MakeSummary[]; children: ReactNode }) => (
  <CatalogContext.Provider value={makes}>{children}</CatalogContext.Provider>
);

export const useMakes = (): MakeSummary[] => useContext(CatalogContext);
