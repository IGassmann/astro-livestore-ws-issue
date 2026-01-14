import { storeRegistry } from '@/livestore';
import React, { Suspense } from "react";
import { StoreRegistryProvider } from "@livestore/react";
import { ErrorBoundary } from "react-error-boundary";

type Props = {
  loading: React.ReactNode;
  error: React.ReactNode;
  children: React.ReactNode;
};

export function LikesProvider({ children, loading, error }: Props) {
  return (
    <ErrorBoundary fallback={error}>
      <Suspense fallback={loading}>
        <StoreRegistryProvider storeRegistry={storeRegistry}>
          {children}
        </StoreRegistryProvider>
      </Suspense>
    </ErrorBoundary>
  );
}
