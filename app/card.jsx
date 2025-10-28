export default function Card({ nombre, edad, profesion }) {
  return (
    <div className="card">
      <p><strong>{nombre}</strong></p>
      <p className="muted">Edad: {edad}</p>
      <p className="muted">Profesión: {profesion}</p>
    </div>
  );
}