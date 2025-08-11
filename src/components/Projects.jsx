import React from "react"
import { useEffect } from 'react';

function Projects () {

// Aseguramos que el gradiente se aplique correctamente al montar el componente
useEffect(() => {
  document.documentElement.classList.add('bg-gradient-to-r', 'from-blue-700', 'via-purple-800', 'to-black');
  return () => {
    document.documentElement.classList.remove('bg-gradient-to-r', 'from-blue-700', 'via-purple-800', 'to-black');
  };
}, []);

    return  <>
       <section className="projects">
      <h2>Mis Proyectos</h2>
      <div className="project-card">
        <div className="project-image">
          <img src={'images/perfil_provisorio.jpeg'} alt="Mi proyecto" />
          <div className="overlay">
            <a href="https://demo-link.com" target="_blank" rel="noreferrer">🔗 Ver Demo</a>
            <a href="https://github.com/Nahuel00-ME/NahuelMendoza_Sakumu.git" target="_blank" rel="noreferrer">💻 Código</a>
          </div>
        </div>
        <div className="project-info">
          <h3>App de Tareas</h3>
          <p>Una app sencilla para organizar tareas diarias. CRUD con React y localStorage.</p>
          <p><strong>Tecnologías:</strong> React, CSS</p>
        </div>
      </div>
    </section>
      </>
        
}

export default Projects