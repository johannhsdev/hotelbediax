import React, { createContext } from "react";

type HotelBediaXContextType = {};

export const HotelBediaXContext = createContext<HotelBediaXContextType>(
  {} as HotelBediaXContextType
);

export function HotelBediaXProvider({ children }: { children: React.ReactNode }) {
  return (
    <HotelBediaXContext.Provider value={{}}>
      {children}
    </HotelBediaXContext.Provider>
  );
}
