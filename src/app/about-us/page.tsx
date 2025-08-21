"use client";

import "@/app/about-us/css/about-us.css";
import "@/app/about-us/css/hero.css";

import Image from "next/image";


export default function AboutUs() {
  return (
    <main className="main__about">

      <section className="hero__banner">
        <h2>¿Quiénes Somos?</h2>
      </section>

      <section className="hero__info">
        <h4>
          Comprometidos, apasionados responsables, atentos y siempre listos para brindarte lo mejor
        </h4>
        <p>
          Somos <span className="hero__info-span">Cineticos</span>, un centro de entretenimiento cinematográfico costarricense que reúne en un solo lugar todo lo que necesitas para disfrutar al máximo: salas de cine de alta tecnología, restaurante, zona de juegos, amplio parqueo y atención personalizada.
          Cada miembro de nuestro equipo es parte clave de esta experiencia única, asegurando que tu visita sea cómoda, segura y memorable desde el primer momento.
        </p>
      </section>

      <section className="about__grid">
        <div className="about__item about__item--img">
          <Image
            src="/images/general-services/about-us/corporate-mission.jpg"
            alt="Nuestra Misión"
            width={600}
            height={400}
            className="about__image"
          />
        </div>
        <div className="about__item about__item--text">
          <h3 className="about__title">Nuestra Misión</h3>
          <p>Crear experiencias cinematográficas inolvidables a precios accesibles.</p>
        </div>

        <div className="about__item about__item--text">
          <h3 className="about__title">Nuestra Visión</h3>
          <p>Ser la cadena de cines líder en Latinoamérica con innovación y cercanía.</p>
        </div>
        <div className="about__item about__item--img">
          <Image
            src="/images/general-services/about-us/corporate-vision.jpg"
            alt="Nuestra Visión"
            width={600}
            height={400}
            className="about__image"
          />
        </div>

        <div className="about__item about__item--img">
          <Image
            src="/images/general-services/about-us/corporate-values.avif"
            alt="Nuestros Valores"
            width={600}
            height={400}
            className="about__image"
          />
        </div>
        <div className="about__item about__item--text">
          <h3 className="about__title">Nuestros Valores</h3>
          <p>Pasión por el cine, integridad, servicio al cliente, respeto y sostenibilidad.</p>
        </div>

        <div className="about__item about__item--text">
          <h3 className="about__title">Nuestro Equipo</h3>
          <p>Cada colaborador es parte esencial de la magia: atentos, comprometidos y con vocación de servicio.</p>
        </div>
        <div className="about__item about__item--img">
          <Image
            src="/images/general-services/about-us/corporate-employees.avif"
            alt="Colaboradores de la empresa"
            width={600}
            height={400}
            className="about__image"
          />
        </div>
      </section>

    </main>
  );
}
