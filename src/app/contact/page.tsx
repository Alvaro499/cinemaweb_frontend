"use client";

import "@/app/contact/css/contact.css";
import "@/app/contact/css/contact-form.css";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Formulario enviado");
  };

  return (

    <main className="main__contact">
      <section className="hero__banner-contact">
        <h2>Contáctanos</h2>
        <p>
          Cualquier duda, consulta o crítica que tengas, nos la puedes enviar
          a nuestro correo desde el siguiente formulario
        </p>
      </section>

      <form className="form" onSubmit={handleSubmit}>
        <h4 className="form__title">Formulario de Contacto</h4>

        <div className="form__inputs">
          <label className="form__label">
            <input type="text" className="form__input" placeholder=" " />
            <span className="form__text">Escribe tu nombre completo</span>
          </label>

          <label className="form__label">
            <input type="email" className="form__input" placeholder=" " />
            <span className="form__text">Escribe tu correo electrónico</span>
          </label>

          <label className="form__label">
            <textarea className="form__input" placeholder=" " rows={4}></textarea>
            <span className="form__text">Escribe tu consulta</span>
          </label>
        </div>

        <input type="submit" value="Enviar" className="form__submit" />
      </form>
    </main>
  );
}