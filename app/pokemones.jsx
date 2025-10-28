'use client';

import { useEffect, useState } from "react";
const firstReachable = async (urls) => {
  for (const u of urls) {
    if (!u) continue;
    try {
      await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = u;
      });
      return u;
    } catch {}
  }
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>
      <rect width='100%' height='100%' fill='#f1f5f9'/>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#64748b' font-size='14'>sin imagen</text>
    </svg>`
  );
  return `data:image/svg+xml;charset=utf-8,${svg}`;
};

export default function Pokemones() {
  const [pokemones, setPokemones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await res.json();

        const lista = await Promise.all(
          data.results.map(async (p) => {
            const detalle = await (await fetch(p.url)).json();
            const id = detalle.id;
            const direct1 = detalle?.sprites?.other?.["official-artwork"]?.front_default || "";
            const direct2 = detalle?.sprites?.front_default || "";
            const ghOfficial = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
            const ghClassic  = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
            const imagen = await firstReachable([direct1, direct2, ghOfficial, ghClassic]);
            return { id, nombre: detalle.name, imagen };
          })
        );

        setPokemones(lista);
      } catch (e) {
        setPokemones([]);
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  return (
    <main className="card">
      <h2>Pokémon API</h2>
      {cargando ? (
        <p className="muted">Cargando...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}>
          {pokemones.map(p => (
            <li key={p.id} className="card" style={{ textAlign: "center" }}>
              <p style={{ textTransform: "capitalize", marginBottom: 8 }}><strong>{p.nombre}</strong></p>
              <img src={p.imagen} alt={p.nombre} width={120} height={120} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}