import { useState } from "react";

interface CounterProps {
  label: string;
  value: number;
  onIncrement: () => void;
}

function Counter({ label, value, onIncrement }: CounterProps) {
  return (
    <button type="button" onClick={onIncrement}>
      {label} ({value})
    </button>
  );
}

export function CounterSum() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter label="A" value={a} onIncrement={() => setA((value) => value + 1)} />
      <Counter label="B" value={b} onIncrement={() => setB((value) => value + 1)} />
      <p>Somme : {a + b}</p>
    </>
  );
}