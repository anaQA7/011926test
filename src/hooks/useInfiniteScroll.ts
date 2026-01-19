import { useEffect, useRef, useState } from "react";

export function useInfiniteScroll(callback: () => void, isLoading: boolean) {
  const [isFetching, setIsFetching] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const lastElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetching) {
        setIsFetching(true);
        callback();
        setTimeout(() => setIsFetching(false), 500);
      }
    });

    if (lastElementRef.current) {
      observer.current.observe(lastElementRef.current);
    }

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [callback, isLoading, isFetching]);

  return { lastElementRef, isFetching };
}
