import { useEffect } from "react";

export default function useKeyPress(
  key,
  cb,
  { target = window, event = "keydown" },
) {
  return useEffect(() => {
    const handler = (e) => {
      if (event.key !== key) {
        return;
      }
      cb(e);
    };
    target.addEventListener(event, handler);

    return () => {
      target.removeEventListener(event, cb);
    };
  }, [key, cb, target, event]);
}
