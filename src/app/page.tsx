import Image from "next/image";

import '@/app/page-css/comment-section.css';
import '@/app/page-css/hero.css';
import '@/app/page-css/index.css';
import '@/app/page-css/info-cards.css';
import '@/app/page-css/info-movies.css';


export default function Home() {
  return (
    <main className="main">

      {/* Hero/banner section */}
      <section className="hero">

        <div className="hero__top">
          <div className="hero__content">
            <h1 className="hero__title">
              La magia del cine cerca de ti
            </h1>

            <p className="hero__description">
              Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet
            </p>
          </div>

          <div className="hero__socials">
            <i className="material-icons hero__icon">facebook</i>
            <i className="material-icons hero__icon">twitter</i>
            <i className="material-icons hero__icon">instagram</i>
            <i className="material-icons hero__icon">youtube</i>
          </div>
        </div>

        <form className="hero__form" action="#">
          <h4 className="hero__form-title">¿Algo en particular que te gustaría ver?</h4>
          <div className="hero__form-fields">
            <input type="text" id="title" name="title" placeholder="Título:" />
            <select id="genre" name="genre" defaultValue="">
              <option value="" disabled hidden>
                Géneros
              </option>
              <option value="accion">Acción</option>
              <option value="comedia">Comedia</option>
              <option value="drama">Drama</option>
            </select>

            <button className="hero__submit" type="submit">
              <i className="material-symbols-outlined hero__icon">search</i>
              <span>Buscar</span>
            </button>
          </div>
        </form>

      </section>

      {/* Movies info section */}
      <section className="info__movies">
        <div className="info__movies-header">
          <h3>Mira nuestros último estrenos</h3>
        </div>

        <div className="info__movies-body">
          <div className="info__movies-item">
            <div className="info__movies-img">
              <Image src="/images/movies/superman-2025.png" alt="" width={300} height={450} />
            </div>
            <div className="info__movies-content">
              <h4>Superman 2025</h4>
            </div>
          </div>

          <div className="info__movies-item">
            <div className="info__movies-img">
              <Image src="/images/movies/fantastic-four.png" alt="" width={300} height={450} />
            </div>
            <div className="info__movies-content">
              <h4>Los Cuatro Fantásticos: Primeros Pasos</h4>
            </div>
          </div>

          <div className="info__movies-item">
            <div className="info__movies-img">
              <Image src="/images/movies/ballerina.jpg" alt="" width={300} height={450} />
            </div>
            <div className="info__movies-content">
              <h4>Ballerina</h4>
            </div>
          </div>

          <div className="info__movies-item">
            <div className="info__movies-img">
              <Image src="/images/movies/sinners.png" alt="" width={300} height={450} />
            </div>
            <div className="info__movies-content">
              <h4>Sinners</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Cards info section */}
      <section className="info__cards">
        <div className="info__cards-header">
          <div className="info-cards_br"></div>
          <h2>lorem ipsum impsum</h2>
          <p>Labore inventore nihil natus sunt fugit tempora laboriosam explicabo repellendus omnis cum sapiente</p>
        </div>

        <div className="info__cards-body">
          <div className="info__cards-item">
            <div className="info__cards-image">
              <Image src="/images/general-services/index/parking.jpg" alt="" width={300} height={200} />
            </div>
            <div className="info__cards-content">
              <h4>Parqueo</h4>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt rem iusto debitis sed accusamus, cupiditate tempora cum expedita deleniti id.
              </p>
            </div>
            <div className="info_cards-icon">
              <i className="material-symbols-outlined">parking_meter</i>
            </div>
          </div>

          <div className="info__cards-item">
            <div className="info__cards-image">
              <Image src="/images/general-services/index/restaurant.avif" alt="" width={300} height={200} />
            </div>
            <div className="info__cards-content">
              <h4>Restaurante</h4>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus sapiente nobis incidunt, iste consequatur quae.
              </p>
            </div>
            <div className="info_cards-icon">
              <i className="material-symbols-outlined">restaurant</i>
            </div>
          </div>

          <div className="info__cards-item">
            <div className="info__cards-image">
              <Image src="/images/general-services/index/game-zone.avif" alt="" width={300} height={200} />
            </div>
            <div className="info__cards-content">
              <h4>Zona de juegos</h4>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus sapiente nobis incidunt, iste consequatur quae.
              </p>
            </div>
            <div className="info_cards-icon">
              <i className="material-symbols-outlined">stadia_controller</i>
            </div>
          </div>

          <div className="info__cards-item">
            <div className="info__cards-image">
              <Image src="/images/general-services/index/store.avif" alt="" width={300} height={200} />
            </div>
            <div className="info__cards-content">
              <h4>Tiendas</h4>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus sapiente nobis incidunt, iste consequatur quae.
              </p>
            </div>
            <div className="info_cards-icon">
              <i className="material-symbols-outlined">storefront</i>
            </div>
          </div>
        </div>
      </section>

      {/* Comments section */}
      <section className="comment__section">
        <h2 className="comment__section-title">
          Lorem ipsum is simply dummy text of the printing and typesetting industry
        </h2>

        <div className="comment__section-list">
          <div className="comment__section-item">
            <div className="comment__section-content">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
                blanditiis provident deleniti corrupti dicta. Consequatur est culpa
                ratione fugit deserunt nesciunt et similique. Voluptatum fuga atque
                quia magnam, placeat fugiat.
              </p>
            </div>
            <div className="comment__section-user">
              <p>Lorna2502</p>
              <div>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
              </div>
            </div>
          </div>

          <div className="comment__section-item">
            <div className="comment__section-content">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
                blanditiis provident deleniti corrupti dicta. Consequatur est culpa
                ratione fugit deserunt nesciunt et similique. Voluptatum fuga atque
                quia magnam, placeat fugiat.
              </p>
            </div>
            <div className="comment__section-user">
              <p>TíoChuck</p>
              <div>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
              </div>
            </div>
          </div>

          <div className="comment__section-item">
            <div className="comment__section-content">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
                blanditiis provident deleniti corrupti dicta. Consequatur est culpa
                ratione fugit deserunt nesciunt et similique. Voluptatum fuga atque
                quia magnam, placeat fugiat.
              </p>
            </div>
            <div className="comment__section-user">
              <p>Silex799</p>
              <div>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
              </div>
            </div>
          </div>

          <div className="comment__section-item">
            <div className="comment__section-content">
              <p>Buen Servicio</p>
            </div>
            <div className="comment__section-user">
              <p>Silex799</p>
              <div>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
              </div>
            </div>
          </div>

          <div className="comment__section-item">
            <div className="comment__section-content">
              <p>Buen Servicio</p>
            </div>
            <div className="comment__section-user">
              <p>Silex799</p>
              <div>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
                <i className="material-symbols-outlined">star</i>
              </div>
            </div>
          </div>
        </div>
      </section>


    </main>
  );
}
