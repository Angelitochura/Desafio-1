'use client';

import { useState } from "react";
import Card from "./card";
import Contador from "./contador";
import Pokemones from "./pokemones";
import Starwars from "./starwars";

const PERSONAS_INICIALES = [
  { id: 1, nombre: 'Ana López',    edad: 25, profesion: 'Diseñadora UX' },
  { id: 2, nombre: 'Carlos Méndez', edad: 30, profesion: 'Desarrollador Frontend' },
  { id: 3, nombre: 'Lucía Torres',  edad: 27, profesion: 'Analista de Datos' },
  { id: 4, nombre: 'Javier Ríos',   edad: 35, profesion: 'Project Manager' },
  { id: 5, nombre: 'Mariana Cruz',  edad: 29, profesion: 'QA Tester' }
];

function crearPersonaAleatoria(id) {
  const nombres = ['Sofía', 'Miguel', 'Valentina', 'Andrés', 'Camila', 'Daniel', 'Paula', 'Mateo'];
  const profes  = ['Backend', 'Frontend', 'UX', 'QA', 'Data', 'Mobile', 'DevOps', 'PM'];
  const nombre  = `${nombres[Math.floor(Math.random()*nombres.length)]} ${['López','Méndez','Rojas','Guzmán','Torres','Ríos'][Math.floor(Math.random()*6)]}`;
  const edad    = 20 + Math.floor(Math.random()*25);
  const profesion = profes[Math.floor(Math.random()*profes.length)];
  return { id, nombre, edad, profesion };
}

export default function Home() {
  const [personas, setPersonas] = useState(PERSONAS_INICIALES);
  const [nextId, setNextId] = useState(PERSONAS_INICIALES.length + 1);

  const agregar = () => {
    const nueva = crearPersonaAleatoria(nextId);
    setPersonas(prev => [...prev, nueva]);
    setNextId(prev => prev + 1);
  };

  const quitarUltima = () => {
    setPersonas(prev => prev.slice(0, -1));
  };

  return (
    <>
      <h1>Hola UAB</h1>

      <Contador />

      <div className="actions" style={{ marginTop: 12 }}>
        <button onClick={agregar}>➕ Agregar tarjeta aleatoria</button>
        <button onClick={quitarUltima}>➖ Quitar última tarjeta</button>
      </div>

      <div className="grid" style={{ marginTop: 16 }}>
        {personas.map(p => (
          <Card key={p.id} nombre={p.nombre} edad={p.edad} profesion={p.profesion} />
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <Pokemones />
      </div>

      <div style={{ marginTop: 32 }}>
        <Starwars />
      </div>
    </>
  );
}