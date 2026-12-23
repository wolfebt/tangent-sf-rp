import React, { useEffect } from 'react';
import FolioContainer from '../components/Folio/FolioContainer';
import { useDBMCatalog } from '../context/DBMContext';

const Folio = () => {
  const { ensureHeavySeedsLoaded } = useDBMCatalog() || {};
  useEffect(() => {
    ensureHeavySeedsLoaded?.();
  }, [ensureHeavySeedsLoaded]);
  return <FolioContainer />;
};

export default Folio;
