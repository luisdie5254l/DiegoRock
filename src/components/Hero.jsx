import hero from "../assets/hero.jpg";

function Hero() {
    return (
        <section
            className="hero"
            style={{
                backgroundImage: `url(${hero})`,
            }}
        >
            <div className="hero-content">
                <h1>One Page Wonder</h1>

                <h2>Rock para todos</h2>

                <button className="btn btn-info text-white">
                    Leer Más
                </button>
            </div>
        </section>
    );
}

export default Hero;