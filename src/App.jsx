import foto from './assets/foto.jpeg'
import './App.css'

function App() {
  return (
    <div className="page">
      <aside>
        <img src={foto} alt="Mi foto" />
        <h1>Estefania Orrego</h1>
        <p>Estudiante de informática</p>
        <a className="boton" href="mailto:estefaniaorrego22@gmail.com">Escribime</a>
        <p>estefaniaorrego22@gmailcom</p>
        <p>
          <a className="red" href="https://github.com/3sTeff" target="_blank">GitHub</a>
        </p>
        <p>
          <a className="red" href="https://www.linkedin.com/in/estefaniaorrego22/" target="_blank">LinkedIn</a>
        </p>
      </aside>

      <main>
        <section>
          <h2>Sobre mí</h2>
          <p className="intro">Estudiante interesada en desarrollarse profesionalmente en el área de informática y tecnología.Me destaco por mi capacidad de aprendizaje, adaptación a nuevas herramientas y
            resolución de problemas. Cuento con experiencia académica que me permitió desarrollar
            responsabilidad, organización, trabajo en equipo y comunicación efectiva.</p>
        <section>
        </section>
          <h2>Educación</h2>
          <article>
            <h3>Licenciatura en Informática</h3>
            <p>Universidad Nacional del Oeste, 2024 a la actualidad</p>
          </article>
        </section>

        <section>
          <h2>Tecnologías</h2>
          <ul className="tags">
            <li>JavaScript</li>
            <li>C</li>
            <li>Python</li>
            <li>Assembler</li>
          </ul>
        </section>

        <section>
          <h2>Proyectos</h2>
          <article>
            <h3>Byte café</h3>
            <p>Aplicación en desarrollo para gestionar los turnos de un ciber café</p>
          </article>

        </section>
      </main>
    </div>
  )
}

export default App