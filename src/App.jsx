import "./App.css";

import apoyo1 from "./assets/apoyo1.png.JPG";
import apoyo2 from "./assets/apoyo2.png.JPG";
import apoyo3 from "./assets/apoyo3.png.JPG";
import apoyo4 from "./assets/apoyo4.png.JPG";

function App() {
  return (
    <div className="app">

      {/* MENU */}

      <nav className="navbar">
        <div className="logo">
          🤝 Acompáñame
        </div>

        <ul className="menu">

          <li>
            <a href="#inicio">Inicio</a>
          </li>

          <li>
            <a href="#conocenos">Conócenos</a>
          </li>

          <li className="dropdown">
            Servicios
            <ul className="dropdown-menu">
              <li>Psicología</li>
              <li>Consulta Médica</li>
              <li>Acompañamiento</li>
              <li>Orientación Social</li>
            </ul>
          </li>

          <li className="dropdown">
            Membresías
            <ul className="dropdown-menu">
              <li>Plan Mensual</li>
              <li>Plan Trimestral</li>
              <li>Plan Anual</li>
            </ul>
          </li>

          <li>
            <a href="#contacto">Contáctanos</a>
          </li>

        </ul>
      </nav>

      {/* HERO */}

      <section className="hero" id="inicio">
        <h1>Acompáñame</h1>

        <p>
          Porque quien cuida también necesita ser cuidado.
        </p>
      </section>

      {/* SECCION 1 */}

      <section className="section">

        <div className="text">
          <h2>El peso invisible del cuidado</h2>

          <p>
            Detrás de cada persona dependiente existe alguien que entrega su
            tiempo, energía y amor cada día.
          </p>

          <p>
            Muchas personas cuidadoras enfrentan agotamiento físico,
            estrés emocional y dificultades económicas mientras dejan
            sus propias necesidades en segundo plano.
          </p>

          <p>
            En Acompáñame creemos que nadie debería enfrentar esta
            responsabilidad en soledad.
          </p>
        </div>

        <img src={apoyo1} alt="Cuidadora" />

      </section>

      {/* SECCION 2 */}

      <section className="section reverse">

        <img src={apoyo2} alt="Aplicación" />

        <div className="text">

          <h2>Un apoyo al alcance de tu mano</h2>

          <p>
            Nuestra misión es conectar a cuidadores con profesionales
            que puedan orientarlos, escucharlos y acompañarlos.
          </p>

          <p>
            A través de nuestra plataforma podrás acceder a psicólogos,
            asistentes sociales y especialistas desde cualquier lugar.
          </p>

        </div>

      </section>

      {/* SECCION 3 */}

      <section className="section">

        <div className="text">

          <h2>Construyendo redes de apoyo</h2>

          <p>
            Cuidar no debería ser una tarea solitaria.
          </p>

          <p>
            Nuestra plataforma permite crear vínculos entre cuidadores
            y profesionales, entregando orientación permanente y apoyo
            emocional cuando más se necesita.
          </p>

        </div>

        <img src={apoyo3} alt="Conexión y apoyo" />

      </section>

      {/* SECCION 4 */}

      <section className="section reverse">

        <img src={apoyo4} alt="Testimonio" />

        <div className="text">

          <h2>Historias que inspiran</h2>

          <p>
            El verdadero impacto de Acompáñame se refleja en las personas
            que han encontrado apoyo, tranquilidad y acompañamiento.
          </p>

          <p>
            Muchas familias logran reducir la sobrecarga emocional,
            recuperar espacios personales y mejorar significativamente
            su calidad de vida.
          </p>

        </div>

      </section>

      {/* CONOCENOS */}

      <section className="info" id="conocenos">

        <h2>¿Quiénes somos?</h2>

        <p>
          Somos un equipo comprometido con el desarrollo de soluciones
          que generen un impacto positivo en la vida de las personas cuidadoras.
        </p>

        <p>
          Sabemos lo difícil y desgastante que puede ser cuidar a un ser querido
          que depende de nosotros para realizar sus actividades diarias.
        </p>

        <p>
          Por eso creamos Acompáñame, una plataforma orientada a brindar
          apoyo profesional, orientación y acompañamiento constante.
        </p>

      </section>

      {/* MEMBRESIAS */}

      <section className="planes">

        <h2>Conoce nuestras membresías</h2>

        <div className="cards">

          <div className="card">
            <h3>Plan Mensual</h3>
            <p className="precio">$62.800</p>
            <p>Acceso completo a profesionales.</p>
          </div>

          <div className="card">
            <h3>Plan Trimestral</h3>
            <p className="precio">$169.500</p>
            <p>Ahorro sobre el plan mensual.</p>
          </div>

          <div className="card">
            <h3>Plan Anual</h3>
            <p className="precio">$628.000</p>
            <p>La mejor alternativa para familias.</p>
          </div>

        </div>

      </section>

      {/* CONTACTO */}

      <section className="contacto" id="contacto">

        <h2>Contáctanos</h2>

        <form>

          <input
            type="text"
            placeholder="Nombre completo"
          />

          <input
            type="email"
            placeholder="Correo electrónico"
          />

          <input
            type="text"
            placeholder="Teléfono"
          />

          <textarea
            placeholder="Cuéntanos tu situación"
          ></textarea>

          <button>
            Solicitar orientación
          </button>

        </form>

        <div className="datos">

          <p>📧 contacto@acompaname.cl</p>

          <p>📞 +56 9 4567 8910</p>

          <p>📞 +56 9 8765 4321</p>

        </div>

      </section>

      <footer>
        © 2026 Acompáñame - Porque quien cuida también necesita ser cuidado.
      </footer>

    </div>
  );
}

export default App;