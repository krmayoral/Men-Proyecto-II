import React, { useState } from "react";
import "./App.css";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <div className={`menu ${open ? "open" : ""}`}>
        <button className="menu-title" onClick={() => setOpen(!open)}>
          Actividades de Proyecto II
          <span className={`arrow ${open ? "rotate" : ""}`}>▼</span>
        </button>

        <div className={`menu-content ${open ? "show" : ""}`}>
          <a
            href="https://drive.google.com/file/d/1LR9v6BbehrdvMgr_ybz6gs-zeWH3OHxl/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Actividad preliminar. Retomando mi primer sprint
          </a>

          <a
            href="https://drive.google.com/file/d/1R022IhOkk4uAr77HEsn1Njx7fYIfU476/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Actividad 1. Primera fase de desarrollo, revisión y ajuste de los Sprint
          </a>

          <a
            href="https://drive.google.com/file/d/1tm-HixEBF8pw3t1Ysw24ZXgrflQRSCT-/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Actividad 2. Segunda fase de desarrollo, revisión y ajuste de los Sprints y el backlog
          </a>

          <a
            href="https://drive.google.com/file/d/1nwf9ebjp6tHWNaSgzcV7soWCjBjUxT4i/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Actividad 3. Tercera fase de desarrollo, revisión y ajuste de los Sprints y el backlog
          </a>

          <a
            href="https://drive.google.com/file/d/1yO5M3fiYjJQUIUwJ_VDYoBvoBmQYKrJt/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Actividad integradora. Producto final U3
          </a>

         <a
           href="https://drive.google.com/file/d/1YxC-YFUNlHXPWOJEMxKK7uAjcCf9uYV7/view?usp=sharing"
           target="_blank"
           rel="noopener noreferrer"
           className="menu-item"
          >
           Reporte de modificaciones realizadas.
          </a>

          <a
            href="https://github.com/krmayoral/Agenda-WF.git"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Sistema implementado 
          </a>

          <a
            href="https://drive.google.com/file/d/1QdoIWHJjXXQukVVzizNnqOinfWKbmNuz/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="menu-item"
          >
            Código fuente
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;


