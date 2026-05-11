import { useEffect, useState } from "react";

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
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    setLoading(true);
    setError(null);

    try {
      const response = await loader();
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
        const response = await loader();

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
  }, [errorMessage, loader]);

  return {
    data,
    error,
    loading,
    reload,
  };
}
