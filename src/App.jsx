import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import TablaUsuarios from "./components/usuarios/TablaUsuarios";
import ActualizarUsuario from "./components/usuarios/ActualizarUsuario";
import TablaAutores from "./components/autores/TablaAutores";
import ActualizarAutor from "./components/autores/ActualizarAutor";
import TablaCategorias from "./components/categorias/TablaCategorias";
import ActualizarCategoria from "./components/categorias/ActualizarCategoria";
import TablaLibros from "./components/libros/TablaLibros";
import ActualizarLibro from "./components/libros/ActualizarLibro";
import TablaPrestamos from "./components/prestamos/TablaPrestamos";
import ActualizarPrestamo from "./components/prestamos/ActualizarPrestamo";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/usuarios">Usuarios</Link> |{" "}
                <Link to="/autores">Autores</Link> |{" "}
                <Link to="/categorias">Categorías</Link> |{" "}
                <Link to="/libros">Libros</Link> |{" "}
                <Link to="/prestamos">Préstamos</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Navigate to="/usuarios" />} />

                <Route path="/usuarios" element={<TablaUsuarios />} />
                <Route path="/actualizar-usuarios/:id" element={<ActualizarUsuario />} />

                <Route path="/autores" element={<TablaAutores />} />
                <Route path="/actualizar-autores/:id" element={<ActualizarAutor />} />

                <Route path="/categorias" element={<TablaCategorias />} />
                <Route path="/actualizar-categorias/:id" element={<ActualizarCategoria />} />

                <Route path="/libros" element={<TablaLibros />} />
                <Route path="/actualizar-libros/:id" element={<ActualizarLibro />} />

                <Route path="/prestamos" element={<TablaPrestamos />} />
                <Route path="/actualizar-prestamos/:id" element={<ActualizarPrestamo />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;