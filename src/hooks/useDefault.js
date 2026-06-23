import { useState } from "react";

export default function useDefault(defaultValue, initialValue) {
  const [state, setState] = useState(initialValue);

  function setValue(state) {
    if (state == null) {
      setState(defaultValue);
    } else {
      setState(state);
    }
  }

  return [state, setValue];
}
