import "@/assets/public-footer.css";

export default function Footer() {
  return (
    <footer>
      <section className="footer__header">
        <div className="footer__header-title">
          <h4>Visítanos en nuestras redes sociales:</h4>
        </div>
        <div className="footer__header-social">
          <ul>
            <li><a href="">📘</a></li>
            <li><a href="">📺</a></li>
            <li><a href="">❌</a></li>
            <li><a href="">📸</a></li>
          </ul>
        </div>
      </section>

      <section className="footer__main">
        <div className="footer__content">
          <div className="footer__content-item footer__content-us">
            <h4 className="footer__content-title">Nos interesa tu opinión</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              facilisis elementum purus eu ultricies. Ut bibendum velit semper,
              consectetur magna.
            </p>
          </div>

          <div className="footer__content-item footer__content-links">
            <h4 className="footer__content-title">Más Información</h4>
            <ul>
              <li><a href="#">Registrarse como miembro</a></li>
              <li><a href="#">Centro de Ayuda</a></li>
              <li><a href="#">Política y Privacidad</a></li>
              <li><a href="#">Términos y Condiciones</a></li>
            </ul>
          </div>

          <div className="footer__content-item footer__content-contact">
            <h4 className="footer__content-title">Contáctanos</h4>
            <ul>
              <li>
                <a href="#">
                  <i className="material-symbols-outlined">location_on</i> Dirección
                </a>
              </li>
              <li>
                <a href="tel:+123456789">
                  <i className="material-symbols-outlined">call</i> Teléfono
                </a>
              </li>
              <li>
                <a href="mailto:correo@ejemplo.com">
                  <i className="material-symbols-outlined">mail</i> Correo electrónico
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="material-symbols-outlined">edit_note</i> Formulario de contacto
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="footer__">
        <p>2025 Todos los derechos reservados. CINETICOS</p>
      </section>
    </footer>
  );
}
