import { useEffect, useState } from "react";
import { IonIcon } from "@ionic/react";
import { createOutline, trashOutline } from "ionicons/icons";

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEdit, setUsuarioEdit] = useState(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState(null);

  // LISTAR USUARIOS
  const fetchUsuarios = async () => {
    try {
      const res = await fetch("http://localhost:3000/usuarios");
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al obtener usuarios", error);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // EDITAR USUARIO
  const guardarEdicion = async () => {
    try {
      await fetch(`http://localhost:3000/usuarios/${usuarioEdit.id_usuario}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: usuarioEdit.nombre,
          apellido: usuarioEdit.apellido,
          email: usuarioEdit.email,
        }),
      });
      setUsuarioEdit(null);
      fetchUsuarios();
    } catch (error) {
      console.error("Error al editar usuario", error);
    }
  };

  // ELIMINAR USUARIO
  const eliminarUsuario = async () => {
    try {
      await fetch(`http://localhost:3000/usuarios/${usuarioEliminar.id_usuario}`, {
        method: "DELETE",
      });
      setUsuarioEliminar(null);
      fetchUsuarios();
    } catch (error) {
      console.error("Error al eliminar usuario", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Usuarios del sistema</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Apellido</th>
              <th className="p-3">Email</th>
              <th className="p-3">Fecha registro</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id_usuario} className="border-t text-center">
                <td className="p-3">{u.id_usuario}</td>
                <td className="p-3">{u.nombre}</td>
                <td className="p-3">{u.apellido}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{new Date(u.fecha_registro).toLocaleDateString()}</td>
                <td className="p-3 flex justify-center gap-2">
                  <button
                    onClick={() => setUsuarioEdit(u)}
                    className="p-2 bg-amber-400 rounded hover:bg-amber-300 cursor-pointer"
                  >
                    <IonIcon icon={createOutline} />
                  </button>
                  <button
                    onClick={() => setUsuarioEliminar(u)}
                    className="p-2 bg-red-400 rounded hover:bg-red-300 cursor-pointer"
                  >
                    <IonIcon icon={trashOutline} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL EDITAR */}
      {usuarioEdit && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-semibold mb-4">Editar Usuario</h2>
            <input
              className="w-full mb-2 border p-2 rounded"
              value={usuarioEdit.nombre}
              onChange={(e) => setUsuarioEdit({ ...usuarioEdit, nombre: e.target.value })}
            />
            <input
              className="w-full mb-2 border p-2 rounded"
              value={usuarioEdit.apellido}
              onChange={(e) => setUsuarioEdit({ ...usuarioEdit, apellido: e.target.value })}
            />
            <input
              className="w-full mb-4 border p-2 rounded"
              value={usuarioEdit.email}
              onChange={(e) => setUsuarioEdit({ ...usuarioEdit, email: e.target.value })}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setUsuarioEdit(null)} className="px-4 py-2 bg-slate-200 rounded cursor-pointer">Cancelar</button>
              <button onClick={guardarEdicion} className="px-4 py-2 bg-indigo-500 text-white rounded cursor-pointer">Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ELIMINAR */}
      {usuarioEliminar && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-lg font-semibold mb-4">Eliminar usuario</h2>
            <p className="mb-6">¿Deseas eliminar a <b>{usuarioEliminar.nombre}</b>?</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setUsuarioEliminar(null)} className="px-4 py-2 bg-slate-200 rounded cursor-pointer">Cancelar</button>
              <button onClick={eliminarUsuario} className="px-4 py-2 bg-red-500 text-white rounded cursor-pointer">Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Usuarios;