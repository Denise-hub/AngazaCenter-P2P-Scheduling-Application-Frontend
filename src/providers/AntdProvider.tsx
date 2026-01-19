import { ReactNode } from 'react';

interface AntdProviderProps {
  children: ReactNode;
}

// This provider is now just a wrapper - theme is configured in App.tsx
export const AntdProvider = ({ children }: AntdProviderProps) => {
  return <>{children}</>;
};
