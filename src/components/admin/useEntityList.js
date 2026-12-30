import { useCallback, useEffect, useMemo, useState } from "react";
import { db } from "@/lib/db-client";

export function useEntityList(entityName, options = {}) {
  const optionsKey = JSON.stringify(options);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await db.entities[entityName].list(JSON.parse(optionsKey));
      setItems(Array.isArray(res) ? res : res.items || []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [entityName, optionsKey]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, setItems, loading, error, reload: load };
}

export function useEntityOptions(options = {}) {
  return useMemo(() => options, [JSON.stringify(options)]);
}