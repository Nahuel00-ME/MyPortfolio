import React from "react"
import MiniSakumu from '../images/MiniSakumu.png'
import MiniPrevionex from '../images/Previonex.jpg'
function Projects () {

    return  <>
       <section className="bg-gray-100 pt-12 pb-12 px-6 md:px-20 border-2 border-gray-400">
      <h2 className="text-5xl font-bold text-center">Mis Proyectos</h2>
      <div className="project-card">
        <div className="project-image">
          <img src={MiniSakumu} alt="Mi proyecto"  classname="mx-auto rounded-lg shadow-lg"/>
          <div className="text-xl text-black   flex gap-5  ">
            <a href="https://demo-link.com" target="_blank" rel="noreferrer"
             className="bg-blue-200 text-3xl  border-4 border-solid rounded-xl ">
              <p className="mb-2 mt-2 mr-2">🔗 Ver Demo</p></a>
            <a href="https://github.com/Nahuel00-ME/NahuelMendoza_Sakumu.git" target="_blank" rel="noreferrer"
             className="bg-blue-200  text-3xl  border-4 border-solid rounded-xl">
              <p className="mb-2 mt-2 mr-2 ml-2">💻 Código</p></a>
          </div>
        </div>
        <div className="flex flex-col ">
          <h3 className="text-2xl font-bold">App de Tareas</h3>
          <p className="text-xl">Una app sencilla para organizar tareas diarias. CRUD con React y localStorage.</p>
          <p className="text-2xl font-bold"><strong className="text-2xl font-none">Tecnologías:</strong> CSS3,Node.Js , Express.JS , MySql , JavaScrip </p>
        </div>
      </div>
    </section>
       <section className="bg-gray-100 pt-12 pb-12 px-6 md:px-20 border-2 border-gray-400">
      <div className="project-card">
        <div className="project-image">
          <img src={MiniPrevionex} alt="Mi proyecto"  classname="mx-auto rounded-lg shadow-lg"/>
          <div className="text-xl text-black   flex gap-5  ">
            <a href="https://nahuel00-me.github.io/Previonex/index.html" target="_blank" rel="noreferrer"
             className="bg-blue-200 text-3xl  border-4 border-solid rounded-xl ">
              <p className="mb-2 mt-2 mr-2">🔗 Ver Demo</p></a>
            <a href="https://github.com/Nahuel00-ME/Previonex" target="_blank" rel="noreferrer"
             className="bg-blue-200  text-3xl  border-4 border-solid rounded-xl">
              <p className="mb-2 mt-2 mr-2 ml-2">💻 Código</p></a>
          </div>
        </div>
        <div className="flex flex-col ">
          <h3 className="text-2xl font-bold">Pagina de Referencia</h3>
          <p className="text-xl">Una pagina dedicada a mostrar el trabajo de un licenciado en Seg e Hig.</p>
          <p className="text-2xl font-bold"><strong className="text-2xl font-none">Tecnologías:</strong> HTML , CSS , JAVASCRIP</p>
        </div>
      </div>
    </section>
      </>
        
}

export default Projects