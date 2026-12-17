import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Выбор рынков общий для карты и формы: отметили на карте, в заявке он уже стоит.
const MarketsContext = createContext();

export const MarketsProvider = ({ children }) => {
  const [markets, setMarkets] = useState([]);

  const toggleMarket = useCallback((value) => {
    setMarkets((prev) => (prev.includes(value) ? prev.filter((m) => m !== value) : [...prev, value]));
  }, []);

  const context = useMemo(() => ({ markets, toggleMarket }), [markets, toggleMarket]);
  return <MarketsContext.Provider value={context}>{children}</MarketsContext.Provider>;
};

export const useMarkets = () => useContext(MarketsContext);
