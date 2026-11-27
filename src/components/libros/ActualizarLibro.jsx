import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function ActualizarLibro() {
    const location = useLocation();
    const navigate = useNavigate();
    const libro = location.state;

    const [autores, setAutores] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [titulo, setTitulo] = useState(libro ? libro.titulo : "");
    const [isbn, setIsbn] = useState(libro ? libro.isbn || "" : "");
    const [anio, setAnio] = useState(libro ? libro.anio_publicacion || "" : "");
    const [cantidad, setCantidad] = useState(libro ? libro.cantidad || "" : "");
    const [autorId, setAutorId] = useState(libro ? libro.autor_id || "" : "");
    const [categoriaId, setCategoriaId] = useState(libro ? libro.categoria_id || "" : "");

    useEffect(() => {
        async function cargarListas() {
            let resA = await fetch(`${API}/autores`);
            let datA = await resA.json();
            setAutores(Array.isArray(datA) ? datA : datA.autores || []);

            let resC = await fetch(`${API}/categorias`);
            let datC = await resC.json();
            setCategorias(Array.isArray(datC) ? datC : datC.categorias || []);
        }
        cargarListas();
    }, []);

    async function actualizar() {
        let res = await fetch(`${API}/libros/${libro.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                titulo,
                isbn,
                anio_publicacion: anio,
                cantidad,
                autor_id: autorId,
                categoria_id: categoriaId
            })
        });
        let datos = await res.json();
        alert(datos.mensaje || "Libro actualizado");
        navigate("/libros");
    }

    if (!libro) return <div>No se seleccionó ningún libro.</div>;

    return (
        <div>
            <h2>Actualizar Libro</h2>
            <input type="text" value={libro.id} disabled />
            <input type="text" placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            <input type="text" placeholder="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
            <input type="number" placeholder="Año" value={anio} onChange={(e) => setAnio(e.target.value)} />
            <input type="number" placeholder="Cantidad" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <select value={autorId} onChange={(e) => setAutorId(e.target.value)}>
                <option value="">Seleccione autor</option>
                {autores.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
            </select>
            <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
                <option value="">Seleccione categoría</option>
                {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/libros")}>Regresar</button>
        </div>
    );
}

export default ActualizarLibro;