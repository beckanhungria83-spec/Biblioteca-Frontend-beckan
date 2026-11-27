import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ActualizarAutor() {
    const location = useLocation();
    const navigate = useNavigate();
    const autor = location.state;

    const [nombre, setNombre] = useState(autor ? autor.nombre : "");
    const [nacionalidad, setNacionalidad] = useState(autor ? autor.nacionalidad || "" : "");
    const [fechaNacimiento, setFechaNacimiento] = useState(autor ? String(autor.fecha_nacimiento || "").substring(0, 10) : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:3000/api/autores/" + autor.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                nacionalidad: nacionalidad,
                fecha_nacimiento: fechaNacimiento
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Autor actualizado");
        navigate("/autores");
    }

    if (!autor) {
        return <div>No se seleccionó ningún autor.</div>;
    }

    return (
        <div>
            <h2>Actualizar Autor</h2>
            <input type="text" value={autor.id} disabled />
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Nacionalidad" value={nacionalidad} onChange={(e) => setNacionalidad(e.target.value)} />
            <input type="text" placeholder="Fecha de nacimiento (AAAA-MM-DD)" value={fechaNacimiento} onChange={(e) => setFechaNacimiento(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/autores")}>Regresar</button>
        </div>
    );
}

export default ActualizarAutor;