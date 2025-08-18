import React from 'react'
import { useEffect } from 'react';
import { FaLinkedin ,FaGithub } from "react-icons/fa";
import jake_triste from '../images/jake_triste.png';


function Home() {
  return (
    <div className="py-12 px-12 bg-gray-100 border-b-2 border-gray-400">
      <div className="flex flex-col md:flex-row gap-8">
        {/* IZQUIERDA: TEXTO */}
        <div className="flex-1 flex flex-col justify-center items-center md:items-start p-8 space-y-4 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            ¡Hola! Soy Nahuel 👋
          </h1>
          <p className="text-lg md:text-xl max-w-md">
            Desarrollador Full Stack con pasión por el código, enfocado en construir soluciones eficientes y creativas.
          </p>
        </div>

                <div className="flex-1 flex justify-center items-center p-8">
          <img
            src={jake_triste}
            alt="Perfil de Nahuel"
            className="max-w-[70%] md:max-w-[60%] rounded-full border-4 border-white object-cover shadow-lg transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
      <div className='flex flex-row items-center ml-8 mt-8 space-x-4'>
      <h3 className=' text-2xl justify-center font-bold'>Redes Sociales:</h3>
      <div className="flex-1 flex  mt-8 space-x-4">
        <a href="https://www.linkedin.com/in/nahuelmendoza-pro/" target="_blank" rel="noopener noreferrer" 
        className="bg-blue-200 text-2xl  border-1  rounded-xl ">
         <p> 
          <FaLinkedin  className='text-blue-600 text-5xl '/> </p>
        </a>
        <a href="https://github.com/Nahuel00-ME" target="_blank" rel="noopener noreferrer" 
        className="bg-blue-200 text-2xl  border-1  rounded-xl ">
         <p> 
          <FaGithub  className='text-white-300 text-5xl '/> </p>

        </a>
        </div>
      </div>
    </div>
  );
}

export default Home;
