import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function ActualizarPrestamo() {
    const location = useLocation();
    const navigate = useNavigate();
    const p = location.state;

    const [usuarios, setUsuarios] = useState([]);
    const [libros, setLibros] = useState([]);
    const [usuarioId, setUsuarioId] = useState(p ? p.usuario_id || "" : "");
    const [libroId, setLibroId] = useState(p ? p.libro_id || "" : "");
    const [fechaPrestamo, setFechaPrestamo] = useState(p ? String(p.fecha_prestamo || "").substring(0, 10) : "");
    const [fechaDevolucion, setFechaDevolucion] = useState(p ? String(p.fecha_devolucion || "").substring(0, 10) : "");
    const [estado, setEstado] = useState(p ? p.estado || "" : "");

    useEffect(() => {
        async function cargarListas() {
            let resU = await fetch(`${API}/usuarios`);
            let datU = await resU.json();
            setUsuarios(Array.isArray(datU) ? datU : datU.usuarios || []);

            let resL = await fetch(`${API}/libros`);
            let datL = await resL.json();
            setLibros(Array.isArray(datL) ? datL : datL.libros || []);
        }
        cargarListas();
    }, []);

    async function actualizar() {
        let res = await fetch(`${API}/prestamos/${p.id}`, {
            method: "PUT",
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
        alert(datos.mensaje || "Préstamo actualizado");
        navigate("/prestamos");
    }

    if (!p) return <div>No se seleccionó ningún préstamo.</div>;

    return (
        <div>
            <h2>Actualizar Préstamo</h2>
            <input type="text" value={p.id} disabled />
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
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/prestamos")}>Regresar</button>
        </div>
    );
}

export default ActualizarPrestamo;