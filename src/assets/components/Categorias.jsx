import { useState } from "react";
import { IonIcon } from "@ionic/react";
import { addCircleOutline, pricetagOutline, documentTextOutline } from "ionicons/icons";

const Categorias = () => {
  const [categoria, setCategoria] = useState({
    id_categoria: "",
    nombre_categoria: "",
    descripcion: "",
  });

  const handleChange = (e) => {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:3000/categorias", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(categoria),
      });

      if (response.ok) {
        alert("Categoría creada correctamente");
        setCategoria({
          id_categoria: "",
          nombre_categoria: "",
          descripcion: "",
        });
      }
    } catch (error) {
      console.error("Error al crear categoría:", error);
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8">
        
        {/* Título */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Gestión de Categorías
          </h1>
          <p className="text-slate-500 mt-1">
            Define y organiza las categorías de productos del inventario
          </p>
        </div>

        {/* Contenido distribuido */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* ID Categoría */}
          <div className="bg-slate-50 rounded-xl p-5 border hover:shadow transition">
            <div className="flex items-center gap-3 mb-3">
              <IonIcon icon={pricetagOutline} className="text-2xl text-amber-400" />
              <h2 className="font-semibold text-slate-700">Código</h2>
            </div>
            <input
              type="number"
              name="id_categoria"
              value={categoria.id_categoria}
              onChange={handleChange}
              placeholder="Ej: 101"
              className="w-full bg-transparent border-b-2 border-slate-300 focus:border-amber-400 outline-none py-1"
            />
          </div>

          {/* Nombre */}
          <div className="bg-slate-50 rounded-xl p-5 border hover:shadow transition">
            <div className="flex items-center gap-3 mb-3">
              <IonIcon icon={addCircleOutline} className="text-2xl text-amber-400" />
              <h2 className="font-semibold text-slate-700">Nombre</h2>
            </div>
            <input
              type="text"
              name="nombre_categoria"
              value={categoria.nombre_categoria}
              onChange={handleChange}
              placeholder="Ej: Herramientas"
              className="w-full bg-transparent border-b-2 border-slate-300 focus:border-amber-400 outline-none py-1"
            />
          </div>

          {/* Descripción */}
          <div className="bg-slate-50 rounded-xl p-5 border hover:shadow transition">
            <div className="flex items-center gap-3 mb-3">
              <IonIcon icon={documentTextOutline} className="text-2xl text-amber-400" />
              <h2 className="font-semibold text-slate-700">Descripción</h2>
            </div>
            <textarea
              name="descripcion"
              value={categoria.descripcion}
              onChange={handleChange}
              placeholder="Descripción breve de la categoría"
              rows="2"
              className="w-full bg-transparent border-b-2 border-slate-300 focus:border-amber-400 outline-none resize-none"
            />
          </div>
        </div>

        {/* Botón */}
        <div className="mt-10 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-amber-400 cursor-pointer text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-3 transition shadow"
          >
            <IonIcon icon={addCircleOutline} className="text-xl" />
            Crear Categoría
          </button>
        </div>

      </div>
    </div>
  );
};

export default Categorias;
