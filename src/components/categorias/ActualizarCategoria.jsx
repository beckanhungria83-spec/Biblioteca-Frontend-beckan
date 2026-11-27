import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ActualizarCategoria() {
    const location = useLocation();
    const navigate = useNavigate();
    const categoria = location.state;

    const [nombre, setNombre] = useState(categoria ? categoria.nombre : "");
    const [descripcion, setDescripcion] = useState(categoria ? categoria.descripcion || "" : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:3000/api/categorias/" + categoria.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                descripcion: descripcion
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Categoría actualizada");
        navigate("/categorias");
    }

    if (!categoria) {
        return <div>No se seleccionó ninguna categoría.</div>;
    }

    return (
        <div>
            <h2>Actualizar Categoría</h2>
            <input type="text" value={categoria.id} disabled />
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/categorias")}>Regresar</button>
        </div>
    );
}

export default ActualizarCategoria;