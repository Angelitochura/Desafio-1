'use client';

import { useEffect, useMemo, useState } from "react";

export default function Starwars() {
  const [personas, setPersonas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [orden, setOrden] = useState("name");      
  const [genero, setGenero] = useState("all");     
  const [tipo, setTipo] = useState("all");         
  const [pelicula, setPelicula] = useState("");    

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await fetch("https://swapi.dev/api/people/");
        const data = await res.json();
        setPersonas(data.results || []);
      } catch (e) {
        console.error(e);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const filtradasYOrdenadas = useMemo(() => {
    let lista = [...personas];

    if (genero !== "all") {
      lista = lista.filter(p => (p.gender || "n/a").toLowerCase() === genero);
    }

    if (tipo !== "all") {
      if (tipo === "human")   lista = lista.filter(p => (p.species || []).length === 0);
      if (tipo === "robot")   lista = lista.filter(p => (p.species || []).length > 0);
    }

    if (pelicula) {
      lista = lista.filter(p => (p.films || []).some(url => url.endsWith(`/${pelicula}/`)));
    }

    const by = (a, b, k, num=false) => {
      const va = num ? Number(a[k]) || 0 : (a[k] || "").toString().toLowerCase();
      const vb = num ? Number(b[k]) || 0 : (b[k] || "").toString().toLowerCase();
      if (va < vb) return -1;
      if (va > vb) return 1;
      return 0;
    };
    if (orden === "name")   lista.sort((a,b)=>by(a,b,"name"));
    if (orden === "height") lista.sort((a,b)=>by(a,b,"height",true));
    if (orden === "mass")   lista.sort((a,b)=>by(a,b,"mass",true));

    return lista;
  }, [personas, genero, tipo, pelicula, orden]);

  return (
    <section>
      <div className="card">
        <h2>Star Wars — People</h2>

        {/* Controles */}
        <div className="actions" style={{ flexWrap: "wrap" }}>
          <label>Orden:
            <select value={orden} onChange={e=>setOrden(e.target.value)}>
              <option value="name">Nombre</option>
              <option value="height">Altura</option>
              <option value="mass">Masa</option>
            </select>
          </label>

          <label>Género:
            <select value={genero} onChange={e=>setGenero(e.target.value)}>
              <option value="all">Todos</option>
              <option value="male">Hombre</option>
              <option value="female">Mujer</option>
              <option value="hermaphrodite">Hermafrodita</option>
              <option value="n/a">N/A</option>
            </select>
          </label>

          <label>Tipo:
            <select value={tipo} onChange={e=>setTipo(e.target.value)}>
              <option value="all">Todos</option>
              <option value="human">Humanos</option>
              <option value="robot">Robots</option>
            </select>
          </label>

          <label>Película (#):
            <input
              placeholder="1, 2, 3..."
              value={pelicula}
              onChange={e=>setPelicula(e.target.value.replace(/\D/g,''))}
              style={{ width: 80 }}
            />
          </label>
        </div>

        {cargando ? <p className="muted">Cargando...</p> : (
          <div className="grid" style={{ marginTop: 12 }}>
            {filtradasYOrdenadas.map(p => (
              <div key={p.url} className="card">
                <p><strong>{p.name}</strong></p>
                <p className="muted">Altura: {p.height} • Masa: {p.mass}</p>
                <p className="muted">Género: {p.gender}</p>
                <p className="muted">Películas: {p.films?.length || 0}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}