import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [estado, setEstado] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let respuesta = await fetch("http://localhost:3000/api/usuarios");
        let datos = await respuesta.json();
        setUsuarios(Array.isArray(datos) ? datos : datos.usuarios || []);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let respuesta = await fetch("http://localhost:3000/api/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                correo: correo,
                telefono: telefono,
                estado: estado
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Usuario registrado");
        setNombre("");
        setCorreo("");
        setTelefono("");
        setEstado("");
        consultar();
    }

    async function eliminar(id) {
        let respuesta = await fetch("http://localhost:3000/api/usuarios/" + id, {
            method: "DELETE"
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Usuario eliminado");
        consultar();
    }

    function editar(usuario) {
        navigate("/actualizar-usuarios/" + usuario.id, { state: usuario });
    }

    return (
        <div>
            <h2>Registrar Usuarios</h2>
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} />
            <input type="text" placeholder="Teléfono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
            <input type="text" placeholder="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Usuarios</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Teléfono</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((usuario) => (
                        <tr key={usuario.id}>
                            <td>{usuario.id}</td>
                            <td>{usuario.nombre}</td>
                            <td>{usuario.correo}</td>
                            <td>{usuario.telefono}</td>
                            <td>{usuario.estado}</td>
                            <td>
                                <button onClick={() => editar(usuario)}>Editar</button>
                                <button onClick={() => eliminar(usuario.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaUsuarios;