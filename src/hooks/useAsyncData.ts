import { useEffect, useRef, useState } from "react";

type UseAsyncDataOptions<T> = {
  loader: () => Promise<T>;
  initialData: T;
  errorMessage: string;
};

export function useAsyncData<T>({
  loader,
  initialData,
  errorMessage,
}: UseAsyncDataOptions<T>) {
  const loaderRef = useRef(loader);
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  loaderRef.current = loader;

  async function reload() {
    setLoading(true);
    setError(null);

    try {
      const response = await loaderRef.current();
      setData(response);
    } catch {
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function loadOnMount() {
      setLoading(true);
      setError(null);

      try {
        const response = await loaderRef.current();

        if (isMounted) {
          setData(response);
        }
      } catch {
        if (isMounted) {
          setError(errorMessage);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadOnMount();

    return () => {
      isMounted = false;
    };
  }, [errorMessage]);

  return {
    data,
    error,
    loading,
    reload,
  };
}
