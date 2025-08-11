import React from 'react'
import { useEffect } from 'react';


function Home() {
  // Aseguramos que el gradiente se aplique correctamente al montar el componente
  useEffect(() => {
    document.documentElement.classList.add('bg-gradient-to-r', 'from-blue-700', 'via-purple-800', 'to-black');
    return () => {
      document.documentElement.classList.remove('bg-gradient-to-r', 'from-blue-700', 'via-purple-800', 'to-black');
    };
  }, []);
  
  
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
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
            src='/images/perfil_provisorio.jpeg'
            alt="Perfil de Nahuel"
            className="max-w-[70%] md:max-w-[60%] rounded-full border-4 border-white object-cover shadow-lg transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
