import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ActualizarUsuario() {
    const location = useLocation();
    const navigate = useNavigate();
    const usuario = location.state;

    const [nombre, setNombre] = useState(usuario ? usuario.nombre : "");
    const [correo, setCorreo] = useState(usuario ? usuario.correo || "" : "");
    const [telefono, setTelefono] = useState(usuario ? usuario.telefono || "" : "");
    const [estado, setEstado] = useState(usuario ? usuario.estado || "" : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:3000/api/usuarios/" + usuario.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                correo: correo,
                telefono: telefono,
                estado: estado
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Usuario actualizado");
        navigate("/usuarios");
    }

    if (!usuario) {
        return <div>No se seleccionó ningún usuario.</div>;
    }

    return (
        <div>
            <h2>Actualizar Usuario</h2>
            <input type="text" value={usuario.id} disabled />
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} />
            <input type="text" placeholder="Teléfono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
            <input type="text" placeholder="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/usuarios")}>Regresar</button>
        </div>
    );
}

export default ActualizarUsuario;