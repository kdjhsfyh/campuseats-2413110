import { useEffect, useState } from "react";
import { subscribeToMenuSearch } from "../services/vendors.js";

export function useMenuSearch(vendorId, searchTerm) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const word = searchTerm.trim().toLowerCase().split(/\s+/)[0];

    if (!vendorId || !word) {
      setItems([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToMenuSearch(
      vendorId,
      word,
      (data) => {
        setItems(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [vendorId, searchTerm]);

  return { items, loading, error };
}
