import "@/assets/public-navbar.css";

import Link from "next/link";

export default function PublicNavbar() {
  return (
    <header id="global-navbar">
      <div className="header-logo">
        <img src="/assets/logo/logo.svg" alt="logo" />
      </div>

      <nav>
        <label htmlFor="menu-toggle" className="menu-btn">
          <i className="material-symbols-outlined">menu</i>
          <span>Menu</span>
        </label>

        <input type="checkbox" id="menu-toggle" hidden />

        <ul>
          <li>
            <Link href="/">Inicio</Link>
          </li>
          <li>
            <Link href="/about-us">Acerca de</Link>
          </li>
          <li>
            <Link href="/billboard">Ver Cartelera</Link>
          </li>
          <li>
            <Link href="/contact">Contacto</Link>
          </li>
          <li>
            <Link href="/signup">Crea una cuenta</Link>
          </li>
        </ul>
      </nav>

      <button className="login-btn">Iniciar Sesión</button>
    </header>
  );
}
