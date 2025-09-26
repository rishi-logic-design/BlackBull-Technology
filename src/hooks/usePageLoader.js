import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const usePageLoader = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); 

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return loading;
};
