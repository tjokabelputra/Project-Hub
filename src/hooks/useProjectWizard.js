import { useState } from 'react';

function useProjectWizard() {
  const [pageIndex, setPageIndex] = useState(0);

  const nextPage = () => {
    setPageIndex((prev) => prev + 1);
  };

  const prevPage = () => {
    setPageIndex((prev) => Math.max(0, prev - 1));
  };

  const goToPage = (page) => {
    setPageIndex(page);
  };

  const resetWizard = () => {
    setPageIndex(0);
  };

  return {
    pageIndex,
    nextPage,
    prevPage,
    goToPage,
    resetWizard,
  };
}

export default useProjectWizard;