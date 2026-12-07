import React, { useEffect } from 'react';
import ClimateConnectComponent from '../components/ClimateConnect';
import type { ClimateConnectLanguage } from '../data/climateConnectCards';
import { updateSEO } from '../utils/seo';

const ClimateConnect = ({ language = 'en' }: { language?: ClimateConnectLanguage }) => {
  useEffect(() => {
    updateSEO(language === 'tr' ? 'climateConnectTr' : 'climateConnect');
  }, [language]);

  return <ClimateConnectComponent language={language} />;
};

export default ClimateConnect;
