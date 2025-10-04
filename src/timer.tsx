import { useState } from "react";
import { useAnimationFrame } from "./hooks/useAnimationFrame";
import { DateInstance } from "./time.ts";

export function Timer() {
  const [startTime] = useState(DateInstance.now());
  const [display, setDisplay] = useState("");

  useAnimationFrame(() => {
    const diff = DateInstance.diff(startTime, DateInstance.now());
    setDisplay("" + diff);
  });

  return (
    <>Timer : {display}</>
  );
}
