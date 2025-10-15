import { useEffect } from 'react';

export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} – Deyfus`;
    
    // Cleanup function para restaurar el título anterior al desmontar
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
};