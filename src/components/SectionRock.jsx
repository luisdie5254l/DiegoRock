import rock1 from "../assets/01.jpg";
import rock2 from "../assets/02.jpg";
import rock3 from "../assets/03.jpg";

function SectionRock() {

    const secciones = [
        {
            id: 1,
            titulo: "Para los que les gusta el Rock...",
            descripcion:
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.",
            imagen: rock1,
            reverse: false,
        },
        {
            id: 2,
            titulo: "Nosotros te Saludamos!!",
            descripcion:
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.",
            imagen: rock2,
            reverse: true,
        },
        {
            id: 3,
            titulo: "Lo mejor del Rock!!",
            descripcion:
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero nam, labore adipisci ea aliquam molestiae provident.",
            imagen: rock3,
            reverse: false,
        },
    ];

    return (
        <div className="container py-5">

            {secciones.map((item) => (
                <div
                    key={item.id}
                    className={`row align-items-center mb-5 ${item.reverse ? "flex-lg-row-reverse" : ""
                        }`}
                >
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3">{item.titulo}</h2>
                        <p>{item.descripcion}</p>
                    </div>

                    <div className="col-lg-6 text-center">
                        <img src={item.imagen} alt={item.titulo} className="circle-img img-fluid" />
                    </div>
                </div>
            ))}

        </div>
    );
}

export default SectionRock;