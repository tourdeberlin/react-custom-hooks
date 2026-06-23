import { useEffect } from "react";

export default function useClickOutside(
  ref,
  handler,
  eventType = "mousedown",
  eventOptions = {},
) {
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        handler(e);
      }
    };

    document.addEventListener(eventType, handleClickOutside, eventOptions);

    return () => {
      document.removeEventListener(eventType, handleClickOutside, eventOptions);
    };
  }, [ref, handler, eventType, eventOptions]);
}
