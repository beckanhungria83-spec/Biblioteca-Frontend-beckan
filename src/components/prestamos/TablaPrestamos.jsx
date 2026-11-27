import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function TablaPrestamos() {
    const [prestamos, setPrestamos] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [libros, setLibros] = useState([]);
    const [usuarioId, setUsuarioId] = useState("");
    const [libroId, setLibroId] = useState("");
    const [fechaPrestamo, setFechaPrestamo] = useState("");
    const [fechaDevolucion, setFechaDevolucion] = useState("");
    const [estado, setEstado] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let resP = await fetch(`${API}/prestamos`);
        let datP = await resP.json();
        setPrestamos(Array.isArray(datP) ? datP : datP.prestamos || []);

        let resU = await fetch(`${API}/usuarios`);
        let datU = await resU.json();
        setUsuarios(Array.isArray(datU) ? datU : datU.usuarios || []);

        let resL = await fetch(`${API}/libros`);
        let datL = await resL.json();
        setLibros(Array.isArray(datL) ? datL : datL.libros || []);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let res = await fetch(`${API}/prestamos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                usuario_id: usuarioId,
                libro_id: libroId,
                fecha_prestamo: fechaPrestamo,
                fecha_devolucion: fechaDevolucion,
                estado
            })
        });
        let datos = await res.json();
        alert(datos.mensaje || "Préstamo registrado");
        setUsuarioId(""); setLibroId(""); setFechaPrestamo(""); setFechaDevolucion(""); setEstado("");
        consultar();
    }

    async function eliminar(id) {
        let res = await fetch(`${API}/prestamos/${id}`, { method: "DELETE" });
        let datos = await res.json();
        alert(datos.mensaje || "Préstamo eliminado");
        consultar();
    }

    return (
        <div>
            <h2>Registrar Préstamos</h2>
            <select value={usuarioId} onChange={(e) => setUsuarioId(e.target.value)}>
                <option value="">Seleccione usuario</option>
                {usuarios.map((u) => <option key={u.id} value={u.id}>{u.nombre}</option>)}
            </select>
            <select value={libroId} onChange={(e) => setLibroId(e.target.value)}>
                <option value="">Seleccione libro</option>
                {libros.map((l) => <option key={l.id} value={l.id}>{l.titulo}</option>)}
            </select>
            <input type="text" placeholder="Fecha préstamo (AAAA-MM-DD)" value={fechaPrestamo} onChange={(e) => setFechaPrestamo(e.target.value)} />
            <input type="text" placeholder="Fecha devolución (AAAA-MM-DD)" value={fechaDevolucion} onChange={(e) => setFechaDevolucion(e.target.value)} />
            <input type="text" placeholder="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Préstamos</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th><th>Usuario</th><th>Libro</th><th>Préstamo</th><th>Devolución</th><th>Estado</th><th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {prestamos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.usuario || usuarios.find((u) => u.id === p.usuario_id)?.nombre || p.usuario_id}</td>
                            <td>{p.libro || libros.find((l) => l.id === p.libro_id)?.titulo || p.libro_id}</td>
                            <td>{String(p.fecha_prestamo || "").substring(0, 10)}</td>
                            <td>{String(p.fecha_devolucion || "").substring(0, 10)}</td>
                            <td>{p.estado}</td>
                            <td>
                                <button onClick={() => navigate(`/actualizar-prestamos/${p.id}`, { state: p })}>Editar</button>
                                <button onClick={() => eliminar(p.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaPrestamos;