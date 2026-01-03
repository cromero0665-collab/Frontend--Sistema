import { useEffect, useState } from "react";
import { IonIcon } from "@ionic/react";
import {
  addCircleOutline,
  pencilOutline,
  trashOutline,
  swapVerticalOutline,
  closeOutline,
  createOutline,
} from "ionicons/icons";

const Movimientos = () => {
  const [movimientos, setMovimientos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [editando, setEditando] = useState(false);
  const [movimientoId, setMovimientoId] = useState(null);

  const [form, setForm] = useState({
    tipo_movimiento: true,
    id_producto: "",
    id_usuario: "",
    cantidad: "",
    observacion: "",
  });

  const fetchMovimientos = async () => {
    const res = await fetch("http://localhost:3000/movimientos");
    const data = await res.json();
    setMovimientos(data);
  };

  const fetchProductos = async () => {
    const res = await fetch("http://localhost:3000/productos");
    const data = await res.json();
    setProductos(data);
  };

  const fetchUsuarios = async () => {
    const res = await fetch("http://localhost:3000/usuarios");
    const data = await res.json();
    setUsuarios(data);
  };

  useEffect(() => {
    Promise.all([
      fetchMovimientos(),
      fetchProductos(),
      fetchUsuarios(),
    ]).finally(() => setLoading(false));
  }, []);

  /* =========================
     HANDLERS
  ========================= */

  const resetForm = () => {
    setForm({
      tipo_movimiento: true,
      id_producto: "",
      id_usuario: "",
      cantidad: "",
      observacion: "",
    });
    setEditando(false);
    setMovimientoId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  /* =========================
     GUARDAR / EDITAR
  ========================= */

  const guardarMovimiento = async () => {
    const producto = productos.find(
      (p) => p.id_producto === Number(form.id_producto)
    );

    if (!producto) return alert("Producto no válido");

    let nuevoStock = producto.stock;

    if (form.tipo_movimiento) {
      nuevoStock += Number(form.cantidad);
    } else {
      if (producto.stock < Number(form.cantidad)) {
        return alert("Stock insuficiente");
      }
      nuevoStock -= Number(form.cantidad);
    }

    if (editando) {
      await fetch(`http://localhost:3000/movimientos/${movimientoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo_movimiento: form.tipo_movimiento,
          cantidad: Number(form.cantidad),
          observacion: form.observacion,
        }),
      });
    } else {
      await fetch("http://localhost:3000/movimientos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cantidad: Number(form.cantidad),
          id_producto: Number(form.id_producto),
          id_usuario: Number(form.id_usuario),
          fecha: new Date(),
        }),
      });

      await fetch(`http://localhost:3000/productos/${producto.id_producto}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre_producto: producto.nombre_producto,
          descripcion: producto.descripcion,
          precio: producto.precio,
          stock: nuevoStock,
          estado: producto.estado,
        }),
      });
    }

    setOpenModal(false);
    resetForm();
    fetchMovimientos();
    fetchProductos();
  };

  /* =========================
     EDITAR
  ========================= */

  const editarMovimiento = (m) => {
    setEditando(true);
    setMovimientoId(m.id_movimiento);
    setForm({
      tipo_movimiento: m.tipo_movimiento,
      id_producto: m.id_producto,
      id_usuario: m.id_usuario,
      cantidad: m.cantidad,
      observacion: m.observacion,
    });
    setOpenModal(true);
  };

  /* =========================
     ELIMINAR
  ========================= */

  const eliminarMovimiento = async (id) => {
    if (!confirm("¿Eliminar este movimiento?")) return;

    await fetch(`http://localhost:3000/movimientos/${id}`, {
      method: "DELETE",
    });

    fetchMovimientos();
  };

  if (loading) return <p className="p-6">Cargando movimientos...</p>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Movimientos</h1>
          <p className="text-slate-500">Entradas y salidas del inventario</p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setOpenModal(true);
          }}
          className="flex items-center gap-2 bg-amber-400 px-4 py-2 rounded-lg font-semibold cursor-pointer transition duration-300 hover:shadow-2xl"
        >
          <IonIcon icon={addCircleOutline} />
          Nuevo movimiento
        </button>
      </div>

      {/* TABLA */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">Tipo</th>
              <th className="p-3">Producto</th>
              <th className="p-3">Usuario</th>
              <th className="p-3 text-center">Cantidad</th>
              <th className="p-3">Fecha</th>
              <th className="p-3">Observación</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id_movimiento} className="border-t">
                <td className="p-3 flex gap-2 items-center">
                  <IonIcon
                    icon={swapVerticalOutline}
                    className={m.tipo_movimiento ? "text-green-600" : "text-red-600"}
                  />
                  {m.tipo_movimiento ? "Entrada" : "Salida"}
                </td>
                <td className="p-3">{m.nombre_producto}</td>
                <td className="p-3">{m.usuario}</td>
                <td className="p-3 text-center font-bold">{m.cantidad}</td>
                <td className="p-3">
                  {new Date(m.fecha).toLocaleDateString()}
                </td>
                <td className="p-3">{m.observacion}</td>
                <td className="p-3 flex justify-center gap-3">
                  <button onClick={() => editarMovimiento(m)} className=" cursor-pointer p-2 bg-amber-400 rounded hover:bg-amber-300">
                    <IonIcon icon={createOutline} />
                  </button>
                  <button onClick={() => eliminarMovimiento(m.id_movimiento)} className="cursor-pointer p-2 bg-red-400 rounded hover:bg-red-300">
                    <IonIcon icon={trashOutline}  />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">
                {editando ? "Editar movimiento" : "Nuevo movimiento"}
              </h2>
              <button onClick={() => setOpenModal(false)} className="cursor-pointer">
                <IonIcon icon={closeOutline} />
              </button>
            </div>

            <select
              onChange={(e) =>
                setForm({ ...form, tipo_movimiento: e.target.value === "true" })
              }
              className="w-full border p-2 rounded"
            >
              <option value="true">Entrada</option>
              <option value="false">Salida</option>
            </select>

            <select
              name="id_producto"
              value={form.id_producto}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              disabled={editando}
            >
              <option value="">Seleccione producto</option>
              {productos.map((p) => (
                <option key={p.id_producto} value={p.id_producto}>
                  {p.nombre_producto} (Stock: {p.stock})
                </option>
              ))}
            </select>

            <select
              name="id_usuario"
              value={form.id_usuario}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              disabled={editando}
            >
              <option value="">Seleccione usuario</option>
              {usuarios.map((u) => (
                <option key={u.id_usuario} value={u.id_usuario}>
                  {u.nombre} {u.apellido}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="cantidad"
              placeholder="Cantidad"
              value={form.cantidad}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

            <textarea
              name="observacion"
              placeholder="Observación"
              value={form.observacion}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

            <button
              onClick={guardarMovimiento}
              className="w-full bg-amber-400 py-2 rounded font-semibold cursor-pointer"
            >
              Guardar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movimientos;
