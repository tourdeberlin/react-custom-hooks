import { useState } from "react";

export default function useToggle(defaultValue = false) {
  const [value, setValue] = useState(defaultValue);

  function toggle() {
    setValue(!value);
  }

  return [value, toggle, setValue];
}
