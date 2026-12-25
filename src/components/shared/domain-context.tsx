"use client";

import React, { createContext, useContext } from "react";

interface DomainContextValue {
  isToolifySubdomain: boolean;
}

const DomainContext = createContext<DomainContextValue>({
  isToolifySubdomain: false,
});

/** Provides server-known subdomain context so SSR links resolve to the correct origin. */
export function DomainProvider({
  isToolifySubdomain,
  children,
}: {
  isToolifySubdomain: boolean;
  children: React.ReactNode;
}) {
  return (
    <DomainContext.Provider value={{ isToolifySubdomain }}>
      {children}
    </DomainContext.Provider>
  );
}

export function useDomainContext() {
  return useContext(DomainContext);
}
