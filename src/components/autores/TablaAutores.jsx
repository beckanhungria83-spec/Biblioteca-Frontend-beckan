import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaAutores() {
    const [autores, setAutores] = useState([]);
    const [nombre, setNombre] = useState("");
    const [nacionalidad, setNacionalidad] = useState("");
    const [fechaNacimiento, setFechaNacimiento] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let respuesta = await fetch("http://localhost:3000/api/autores");
        let datos = await respuesta.json();
        setAutores(Array.isArray(datos) ? datos : datos.autores || []);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let respuesta = await fetch("http://localhost:3000/api/autores", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                nacionalidad: nacionalidad,
                fecha_nacimiento: fechaNacimiento
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Autor registrado");
        setNombre("");
        setNacionalidad("");
        setFechaNacimiento("");
        consultar();
    }

    async function eliminar(id) {
        let respuesta = await fetch("http://localhost:3000/api/autores/" + id, {
            method: "DELETE"
        });

        let datos = await respuesta.json();
        alert(datos.mensaje || "Autor eliminado");
        consultar();
    }

    function editar(autor) {
        navigate("/actualizar-autores/" + autor.id, { state: autor });
    }

    return (
        <div>
            <h2>Registrar Autores</h2>
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Nacionalidad" value={nacionalidad} onChange={(e) => setNacionalidad(e.target.value)} />
            <input type="text" placeholder="Fecha de nacimiento (AAAA-MM-DD)" value={fechaNacimiento} onChange={(e) => setFechaNacimiento(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Autores</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Nacionalidad</th>
                        <th>Fecha de nacimiento</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {autores.map((autor) => (
                        <tr key={autor.id}>
                            <td>{autor.id}</td>
                            <td>{autor.nombre}</td>
                            <td>{autor.nacionalidad}</td>
                            <td>{String(autor.fecha_nacimiento || "").substring(0, 10)}</td>
                            <td>
                                <button onClick={() => editar(autor)}>Editar</button>
                                <button onClick={() => eliminar(autor.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaAutores;