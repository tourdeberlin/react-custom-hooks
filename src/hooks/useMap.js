import { useState } from "react";


// ??

export default function useMap(defaultValue) {
  const [map, setMap] = useState(new Map(defaultValue));

  const set = (key, value) => {
    setMap((prev) => {
      const copy = new Map(prev);
      copy.set(key, value);
      return copy;
    });
  };

  const setAll = (entries) => {
    setMap(() => map.set(entries));
  };

  const remove = (key) => {
    setMap((prev) => {
      const copy = new Map(prev);
      copy.delete(key);
      return copy;
    });
  };

  const reset = () => new Map();

  return {
    map,
    set,
    setAll,
    remove,
    reset,
  };
}
