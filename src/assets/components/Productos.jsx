import { useEffect, useState } from "react";

const Productos = () => {
  const [categorias, setCategorias] = useState([]);
  const [formData, setFormData] = useState({
    id_producto: "",
    id_categoria: "",
    nombre_producto: "",
    descripcion: "",
    precio: "",
    stock: "",
    estado: "Activo",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* 🔹 CARGAR CATEGORÍAS */
  useEffect(() => {
    const obtenerCategorias = async () => {
      try {
        const response = await fetch("http://localhost:3000/categorias", {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        });

        const data = await response.json();
        setCategorias(data);
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }
    };

    obtenerCategorias();
  }, []);

  /* 🔹 MANEJO DE INPUTS */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess("");
  };

  /* 🔹 CREAR PRODUCTO */
  const crearProducto = async () => {
    if (
      !formData.id_producto ||
      !formData.id_categoria ||
      !formData.nombre_producto ||
      !formData.precio ||
      !formData.stock
    ) {
      setError("Todos los campos obligatorios deben estar completos");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Error al crear el producto");
      }

      setSuccess("Producto creado correctamente");
      setFormData({
        id_producto: "",
        id_categoria: "",
        nombre_producto: "",
        descripcion: "",
        precio: "",
        stock: "",
        estado: "Activo",
      });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-full p-8">
      <div className="bg-white w-full max-w-5xl rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">
          Registro de Productos
        </h1>

        {/* GRID DISTRIBUIDO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <input
            type="number"
            name="id_producto"
            placeholder="Código"
            value={formData.id_producto}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          />

          <select
            name="id_categoria"
            value={formData.id_categoria}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          >
            <option value="">Seleccione categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id_categoria} value={cat.id_categoria}>
                {cat.nombre_categoria}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="nombre_producto"
            placeholder="Nombre del producto"
            value={formData.nombre_producto}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          />

          <input
            type="number"
            name="precio"
            placeholder="Precio"
            value={formData.precio}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          />

          <select
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="border-b-2 outline-none p-2"
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>

          <textarea
            name="descripcion"
            placeholder="Descripción del producto"
            value={formData.descripcion}
            onChange={handleChange}
            className="border-b-2 outline-none p-2 md:col-span-3 resize-none"
          />
        </div>

        {/* MENSAJES */}
        {error && <p className="text-red-500 mt-4">{error}</p>}
        {success && <p className="text-green-600 mt-4">{success}</p>}

        {/* BOTÓN */}
        <div className="flex justify-end mt-6">
          <button
            onClick={crearProducto}
            className="bg-amber-400 hover:bg-amber-300 text-white cursor-pointer font-semibold px-6 py-2 rounded-lg transition"
          >
            Guardar Producto
          </button>
        </div>
      </div>
    </div>
  );
};

export default Productos;
