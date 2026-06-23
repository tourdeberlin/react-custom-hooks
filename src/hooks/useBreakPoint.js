import { useEffect, useState } from "react";

export default function createBreakPoint(breakpoints) {
  const entries = Object.entries(breakpoints).sort((a, b) => a[1] - b[1]);
  
  function getBreakpoint(width) {
    let current = entries[0][0];

    for (const [name, minWidth] of entries) {
      if (width >= minWidth) {
        current = name;
      }
    } 

    return current;
  }

  return function useBreakpoint() {
   
  };
}
