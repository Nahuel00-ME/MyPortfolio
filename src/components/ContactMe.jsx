import React from 'react';

const Contact = () => {
  return (
    <section id="contacto" className="contact-section">
      <h2>Contacto</h2>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" name="nombre" placeholder="Tu nombre" required />
        <input type="email" name="email" placeholder="Tu email" required />
        <textarea name="mensaje" placeholder="Escribí tu mensaje..." rows="5" required />
        <button type="submit">Enviar mensaje</button>
      </form>

      <div className="contact-buttons">
        <a href="https://www.linkedin.com/in/nahuelmendoza-pro/" target="_blank" rel="noopener noreferrer" className="btn-linkedin">
          LinkedIn
        </a>
        <a href="https://github.com/Nahuel00-ME" target="_blank" rel="noopener noreferrer" className="btn-github">
          GitHub
        </a>
      </div>

      <footer className="mini-footer">
        <p>© Nahuel Mendoza - Full Stack Developer 💻</p>
      </footer>
    </section>
  );
};

export default Contact;

