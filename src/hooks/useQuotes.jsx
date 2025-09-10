import { useEffect, useState, useRef, useCallback } from "react";

const API_KEY = "lNGLw5GszSOZjQR3PxTQHA==bC4PgWdMlq01NRRu";

function useQuotes() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const controllerRef = useRef(null);

  const fetchQuotes = useCallback(async () => {
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("https://api.api-ninjas.com/v1/quotes", {
        headers: { "X-Api-Key": API_KEY },
        signal: controller.signal,
      });

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const json = await response.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message || "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuotes();

    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [fetchQuotes]);

  return { data, error, isLoading, refetch: fetchQuotes };
}

export default useQuotes;
