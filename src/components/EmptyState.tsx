import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  children?: ReactNode;
}

// Shown when there is nothing to list, for example no books match a search.
function EmptyState({ title, children }: EmptyStateProps) {
  return (
    <div className="message">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export default EmptyState;
