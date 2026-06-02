import { useState } from "react";

function Hero() {
  const [mensaje, setMensaje] = useState(
    "Aprende a crear interfaces web dinámicas con React"
  );

  const [mostrarInfo, setMostrarInfo] = useState(false);

  const [contador, setContador] = useState(0);

  const [color, setColor] = useState("#f8fc2d");

  return (
    <section
      className="hero"
      style={{ backgroundColor: color }}
    >
      <h1>{mensaje}</h1>

      <button
        onClick={() =>
          setMensaje("¡Gracias por visitar nuestra página!")
        }
      >
        Cambiar mensaje
      </button>

      <button
        onClick={() => setMostrarInfo(!mostrarInfo)}
      >
        {mostrarInfo ? "Ocultar información" : "Mostrar información"}
      </button>

      <button
        onClick={() => setContador(contador + 1)}
      >
        Me gusta 👍
      </button>

      <button
  onClick={() =>
    setColor(color === "yellow" ? "blue" : "yellow")
  }
>
  Cambiar color
</button>

      <p>Total de likes: {contador}</p>

      {mostrarInfo && (
        <p>
          React permite crear aplicaciones web dinámicas
          mediante componentes reutilizables.
        </p>
      )}
    </section>
  );
}

export default Hero;