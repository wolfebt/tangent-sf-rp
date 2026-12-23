import React, { useEffect } from 'react';
import DBMContainer from '../components/DBM/DBMContainer';
import { useDBMCatalog } from '../context/DBMContext';

const DBM = () => {
  const { ensureHeavySeedsLoaded } = useDBMCatalog() || {};
  useEffect(() => {
    ensureHeavySeedsLoaded?.();
  }, [ensureHeavySeedsLoaded]);
  return <DBMContainer />;
};

export default DBM;
