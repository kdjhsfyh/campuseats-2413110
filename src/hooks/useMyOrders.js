import { useEffect, useState } from "react";
import { useAuth } from "./useAuth.js";
import { subscribeToMyOrders } from "../services/orders.js";

export function useMyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fromCache, setFromCache] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToMyOrders(
      user.uid,
      (data, cached) => {
        setOrders(data);
        setFromCache(cached);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => {
      unsubscribe();
    };
  }, [user?.uid]);

  return { orders, loading, error, fromCache };
}
