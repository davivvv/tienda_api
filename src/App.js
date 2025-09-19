import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error cargando la API:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Cargando productos...</h2>;
  }

  return (
    <div className="App">
      <header>
        <h1> Proyecto Tienda</h1>
        <nav>
          <a href="#catalogo">Catálogo</a>
          <a href="#descripcion">Mi pagina</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section id="catalogo">
        <h2>Catálogo de Productos</h2>
        <div className="grid">
          {productos.slice(0, 12).map((item) => (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <p>${item.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="descripcion">
        <div className="descripcion-box">
          <p>
            Bienvenido a nuestra tienda en línea. Aquí encontrarás una selección de productos
            de distintas categorías, incluyendo moda, accesorios, tecnología y más. 
            Cada artículo cuenta con imagen, precio y descripción para ayudarte a decidir
            tu próxima compra de manera rápida y sencilla.
          </p>
        </div>
      </section>

      <section id="contacto">
        <h2>Contacto</h2>
        <form>
          <input type="text" placeholder="Tu nombre" required />
          <input type="email" placeholder="Tu correo" required />
          <textarea placeholder="Escribe tu mensaje..." required></textarea>
          <button type="submit">Enviar</button>
        </form>
      </section>
    </div>
  );
}

export default App;
