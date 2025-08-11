import React from "react";

const FloatingNav = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="#top"
        className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
        title="Ir arriba"
      >
        ⬆️
      </a>
      <a
        href="#Contact"
        className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition"
        title="Ir a contacto"
      >
        📩
      </a>
    </div>
  );
};

export default FloatingNav;
