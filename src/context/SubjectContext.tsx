import { createContext, useContext, useState, type ReactNode } from 'react';
import type { SubjectFilter } from '@/types/content';

interface SubjectContextValue {
  subject: SubjectFilter;
  setSubject: (next: SubjectFilter) => void;
}

const SubjectContext = createContext<SubjectContextValue | null>(null);

export function SubjectProvider({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState<SubjectFilter>('all');

  return (
    <SubjectContext.Provider value={{ subject, setSubject }}>
      {children}
    </SubjectContext.Provider>
  );
}

export function useSubject(): SubjectContextValue {
  const context = useContext(SubjectContext);
  if (!context) {
    throw new Error('useSubject must be used within a SubjectProvider');
  }
  return context;
}
