import "@/app/billboard/css/billboard.css";
import "@/app/billboard/css/gallery.css";
import "@/app/billboard/css/searcher.css";
import "@/app/billboard/css/slider.css";


import Image from "next/image";



export default function Billboard() {
    return (
        <main className="main__billboard">
            <div className="header__background"></div>

            <h2 className="slider__title">Últimos Estrenos:</h2>
            <section className="slider__container">
                <div id="slider" className="slider">
                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/ballerina.jpg"
                                alt="Ballerina"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>Ballerina</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>

                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/fantastic-four.png"
                                alt="Los Cuatro Fantásticos: Primeros Pasos"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>Los Cuatro Fantásticos: Primeros Pasos</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>

                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/superman-2025.png"
                                alt="Superman (2025)"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>Superman (2025)</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>

                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/sinners.png"
                                alt="Sinners"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>Sinners</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>

                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/28-years-later.jpg"
                                alt="28 Años Después"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>28 Años Después</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>

                    <div className="slider__item">
                        <div className="slider__img">
                            <Image
                                src="/images/movies/the-ritual.jpg"
                                alt="El Ritual"
                                width={600}
                                height={400}
                                className="slider__image"
                            />
                        </div>
                        <div className="slider__content">
                            <p>El Ritual</p>
                            <button>Reservar Entradas</button>
                        </div>
                    </div>
                </div>

                <button id="left__btn" className="slider__btn left__btn">
                    <span className="material-symbols-outlined">arrow_left_alt</span>
                </button>
                <button id="right__btn" className="slider__btn right__btn">
                    <span className="material-symbols-outlined">arrow_right_alt</span>
                </button>
            </section>

            <section className="search__container">
                <h2 className="search__title">Películas en cartelera:</h2>
                <form className="search__form">
                    <div className="search__genres">
                        <div className="search__select-box">
                            <select className="search__select">
                                <option className="material-symbols-outlined">Filtrar</option>
                            </select>
                            <div className="search__over-select"></div>
                        </div>

                        <div id="search__checkboxes">
                            <label htmlFor="genre-action">
                                <input type="checkbox" id="genre-action" />
                                Acción
                            </label>

                            <label htmlFor="genre-adventure">
                                <input type="checkbox" id="genre-adventure" />
                                Aventura
                            </label>

                            <label htmlFor="genre-kids">
                                <input type="checkbox" id="genre-kids" />
                                Infantiles
                            </label>

                            <label htmlFor="genre-comedy">
                                <input type="checkbox" id="genre-comedy" />
                                Comedia
                            </label>
                        </div>
                    </div>

                    <input
                        type="search"
                        id="search"
                        className="search__input"
                        placeholder="Busca cualquier película por nombre, fecha de lanzamiento, director..."
                    />
                    <button type="submit" className="search__btn">
                        <i className="material-symbols-outlined">search</i>
                    </button>
                </form>

                <div className="cards__container">
                    <div className="cards">
                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/fantastic-four.png"
                                    alt="Fantastic Four"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Fantastic Four</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/28-years-later.jpg"
                                    alt="28 Years Later"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">28 Years Later</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/the-ritual.jpg"
                                    alt="The Ritual"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">The Ritual</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/ballerina.jpg"
                                    alt="Ballerina"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Ballerina</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/superman-2025.png"
                                    alt="Superman 2025"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Superman 2025</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/sinners.png"
                                    alt="Sinners"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Sinners</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>


                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/fantastic-four.png"
                                    alt="Fantastic Four"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Fantastic Four</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/alien-romulus.jpg"
                                    alt="Alien: Romulus"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Alien: Romulus</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                        <div className="card__item">
                            <div className="card__image">
                                <Image
                                    src="/images/movies/mad-max-fury-road-2015.png"
                                    alt="Mad Max: Fury Road (2015)"
                                    width={600}
                                    height={400}
                                    className="card__image-img"
                                />
                            </div>
                            <div className="card__content">
                                <p className="card__title">Mad Max: Fury Road (2015)</p>
                                <button className="card__btn">Ver más</button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}