import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function TablaLibros() {
    const [libros, setLibros] = useState([]);
    const [autores, setAutores] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [isbn, setIsbn] = useState("");
    const [anio, setAnio] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [autorId, setAutorId] = useState("");
    const [categoriaId, setCategoriaId] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let resL = await fetch(`${API}/libros`);
        let datL = await resL.json();
        setLibros(Array.isArray(datL) ? datL : datL.libros || []);

        let resA = await fetch(`${API}/autores`);
        let datA = await resA.json();
        setAutores(Array.isArray(datA) ? datA : datA.autores || []);

        let resC = await fetch(`${API}/categorias`);
        let datC = await resC.json();
        setCategorias(Array.isArray(datC) ? datC : datC.categorias || []);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let res = await fetch(`${API}/libros`, {
            method: "POST",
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
        alert(datos.mensaje || "Libro registrado");
        setTitulo(""); setIsbn(""); setAnio(""); setCantidad(""); setAutorId(""); setCategoriaId("");
        consultar();
    }

    async function eliminar(id) {
        let res = await fetch(`${API}/libros/${id}`, { method: "DELETE" });
        let datos = await res.json();
        alert(datos.mensaje || "Libro eliminado");
        consultar();
    }

    return (
        <div>
            <h2>Registrar Libros</h2>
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
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Libros</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th><th>Título</th><th>ISBN</th><th>Año</th><th>Cantidad</th><th>Autor</th><th>Categoría</th><th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {libros.map((l) => (
                        <tr key={l.id}>
                            <td>{l.id}</td>
                            <td>{l.titulo}</td>
                            <td>{l.isbn}</td>
                            <td>{l.anio_publicacion}</td>
                            <td>{l.cantidad}</td>
                            <td>{l.autor || autores.find((a) => a.id === l.autor_id)?.nombre || l.autor_id}</td>
                            <td>{l.categoria || categorias.find((c) => c.id === l.categoria_id)?.nombre || l.categoria_id}</td>
                            <td>
                                <button onClick={() => navigate(`/actualizar-libros/${l.id}`, { state: l })}>Editar</button>
                                <button onClick={() => eliminar(l.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaLibros;