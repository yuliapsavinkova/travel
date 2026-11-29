import type { ReactNode } from 'react';

interface ContentRendererProps {
  content?: ReactNode;
  className?: string;
}

const ContentRenderer = ({ content, className = '' }: ContentRendererProps) => {
  if (!content) return null;

  return <div className={`prose-content ${className}`}>{content}</div>;
};

export default ContentRenderer;
