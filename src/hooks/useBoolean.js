import { useState } from "react";

export default function useBoolean(inintialValue = false) {
  const [value, setValue] = useState(inintialValue);

  const setTrue = () => {
    setValue(true);
  };

  const setFalse = () => {
    setValue(false);
  };

  return {
    value,
    setTrue,
    setFalse,
  };
}
