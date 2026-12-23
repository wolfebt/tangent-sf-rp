import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const DBMNavContext =
  globalThis.__TANGENT_DBM_NAV_CONTEXT__ ||
  (globalThis.__TANGENT_DBM_NAV_CONTEXT__ = createContext(null));

export const useDBMNav = () => useContext(DBMNavContext) || {};

export const DBMNavProvider = ({ children }) => {
  const [activeCategory, setActiveCategory] = useState('species');
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [history, setHistory] = useState(['species']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isBastionOpen, setIsBastionOpen] = useState(false);
  const [isArchitectModalOpen, setIsArchitectModalOpen] = useState(false);

  const navigateToCategory = useCallback((catKey, subKey = null) => {
    setActiveCategory(catKey);
    setActiveSubcategory(subKey);

    setHistory(prevHistory => {
      const nextHistory = prevHistory.slice(0, historyIndex + 1);
      nextHistory.push(subKey ? `${catKey}:${subKey}` : catKey);
      setHistoryIndex(nextHistory.length - 1);
      return nextHistory;
    });
  }, [historyIndex]);

  const handleBack = useCallback(() => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      const target = history[prevIdx];
      setHistoryIndex(prevIdx);
      if (target.includes(':')) {
        const [cat, sub] = target.split(':');
        setActiveCategory(cat);
        setActiveSubcategory(sub);
      } else {
        setActiveCategory(target);
        setActiveSubcategory(null);
      }
    }
  }, [history, historyIndex]);

  const handleForward = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextIdx = historyIndex + 1;
      const target = history[nextIdx];
      setHistoryIndex(nextIdx);
      if (target.includes(':')) {
        const [cat, sub] = target.split(':');
        setActiveCategory(cat);
        setActiveSubcategory(sub);
      } else {
        setActiveCategory(target);
        setActiveSubcategory(null);
      }
    }
  }, [history, historyIndex]);

  const value = useMemo(() => ({
    activeCategory,
    setActiveCategory,
    activeSubcategory,
    setActiveSubcategory,
    history,
    historyIndex,
    navigateToCategory,
    handleBack,
    handleForward,
    isSidebarOpen,
    setIsSidebarOpen,
    isBastionOpen,
    setIsBastionOpen,
    isArchitectModalOpen,
    setIsArchitectModalOpen
  }), [
    activeCategory,
    activeSubcategory,
    history,
    historyIndex,
    navigateToCategory,
    handleBack,
    handleForward,
    isSidebarOpen,
    isBastionOpen,
    isArchitectModalOpen
  ]);

  return (
    <DBMNavContext.Provider value={value}>
      {children}
    </DBMNavContext.Provider>
  );
};
