import React from 'react';

interface HighlightableSentenceProps {
  id: string;
  chapter: string;
  children: React.ReactNode;
  plainText: string;
  isHighlighted: boolean;
  highlighterMode: boolean;
  onToggle: (id: string, text: string, chapter: string) => void;
  className?: string;
}

export const HighlightableSentence: React.FC<HighlightableSentenceProps> = ({
  id,
  chapter,
  children,
  plainText,
  isHighlighted,
  highlighterMode,
  onToggle,
  className = '',
}) => {
  const handleClick = () => {
    // Allow direct click when highlighter mode is active, or alt/meta-click anytime, or click if already highlighted
    if (highlighterMode || isHighlighted) {
      onToggle(id, plainText, chapter);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((highlighterMode || isHighlighted) && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onToggle(id, plainText, chapter);
    }
  };

  if (!highlighterMode && !isHighlighted) {
    return (
      <span id={id} className={className}>
        {children}
      </span>
    );
  }

  return (
    <span
      id={id}
      role="button"
      tabIndex={0}
      aria-pressed={isHighlighted}
      title={isHighlighted ? 'Remove highlight' : 'Highlight this line for your email'}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`highlightable ${isHighlighted ? 'is-user-highlighted' : ''} ${className}`}
    >
      {children}
    </span>
  );
};
