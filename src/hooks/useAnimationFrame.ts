import { useCallback, useEffect, useRef } from "react";

export function useAnimationFrame(callback: () => void) {
  const animationFrameRef = useRef<number | undefined>(undefined);

  const animate = useCallback(() => {
    try {
      callback();
    } finally {
      animationFrameRef.current = requestAnimationFrame(animate);
    }
  }, [callback])

  useEffect(() => {
    animationFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameRef.current!);
  }, [animate]);
}
