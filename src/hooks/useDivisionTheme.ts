import { useEffect } from 'react';
import type { Division } from '../types';

/** Sets the accent theme for the page (marine = teal). Cleared when the page unmounts. */
export function useDivisionTheme(division: Division | undefined) {
  useEffect(() => {
    const root = document.documentElement;
    if (division === 'marine') root.dataset.division = 'marine'; else delete root.dataset.division;
    return () => { delete root.dataset.division; };
  }, [division]);
}
