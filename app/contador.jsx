'use client';
import { useState } from 'react';

export default function Contador() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const reiniciar   = () => setContador(0);

  return (
    <div className="card">
      <h2>Contador</h2>
      <p>Valor actual: {contador}</p>
      <div className="actions">
        <button onClick={incrementar}>+1</button>
        <button onClick={decrementar}>-1</button>
        <button onClick={reiniciar}>Reiniciar</button>
      </div>
    </div>
  );
}