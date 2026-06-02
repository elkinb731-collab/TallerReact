import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="cards-container">
        <Card
          titulo="HTML"
          descripcion="Aprende a estructurar páginas web profesionales."
        />

        <Card
          titulo="CSS"
          descripcion="Diseña interfaces atractivas y responsivas."
        />

        <Card
          titulo="JavaScript"
          descripcion="Agrega interactividad y lógica a tus aplicaciones."
        />
      </section>

      <Footer />
    </>
  );
}

export default App;