import { useState } from "react";

export default function useStateWithReset(initialValue) {
  const [value, setValue] = useState(initialValue);

  function resetValue() {
    setValue(initialValue);
  }
  return [value, setValue, resetValue];
}
