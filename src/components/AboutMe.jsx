import React from 'react'


function AboutMe() {
  

  return (
    
      <div className="flex flex-col items-center 
      bg-gray-100 pt-12 pb-12 px-6 md:px-20 border-2 border-gray-400" id="about">
        <h2 className="text-5xl text-black font-bold mb-8">
          Sobre mí
        </h2>
        <p className="text-2xl text-black-700 mb-4 text-center tracking-tight ">
          ¡Hola! Soy Nahuel Mendoza, programador full stack 🚀
          Me gusta transformar ideas en código y seguir aprendiendo todos los días.
          Manejo herramientas como JavaScript, React, Node y MySQL.
        </p>
        <p className="text-2xl text-black-700 mb-4 text-center tracking-tight ">
          Estoy empezando mi camino en el desarrollo y estoy con muchas ganas de sumarme a proyectos que me desafíen
          y me permitan seguir creciendo tanto técnica como personalmente.
        </p>
        <p className="text-blue-700 text-2xl text-black-700 mb-4 text-center tracking-tight pb-8xl ">
          Si buscás a alguien comprometido, curioso y con muchas ganas de hacer, ¡acá estoy!
        </p>
      </div>
    
  );
}

export default AboutMe;