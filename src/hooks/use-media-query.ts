import * as React from 'react';

export default function useMediaQuery(query: string | number) {
  // If a number is passed, assume it's a min-width breakpoint
  const mediaQuery = typeof query === 'number' ? `(min-width: ${query}px)` : query;

  const [matches, setMatches] = React.useState<boolean>(false);

  React.useEffect(() => {
    const media = window.matchMedia(mediaQuery);

    const updateMatch = () => {
      setMatches(media.matches);
    };

    // Set initial value
    updateMatch();

    // Listen for changes
    media.addEventListener('change', updateMatch);

    return () => {
      media.removeEventListener('change', updateMatch);
    };
  }, [mediaQuery]);

  return matches;
}

