import { useEffect } from "react";

export default function useEventListener(
  type,
  handler,
  target = window,
  options,
) {
  useEffect(() => {
    const element = target?.current ?? window;
    element.addEventListener(type, handler, options);

    return () => {
      element.removeEventListener(type, handler);
    };
  }, [type, target, options]);
}
