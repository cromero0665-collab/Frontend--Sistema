import { IonIcon } from "@ionic/react"
import { arrowBackOutline, eye, eyeOff, lockClosed, logOut, person } from "ionicons/icons"
import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"

const Registro = () => {
    const [viewPassword, setViewPassword] = useState(false)
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        pass: ''
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        // Limpiar mensajes al escribir
        setError('')
        setSuccess('')
    }

    const manejoBoton = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess('')

        // Validación básica
        if (!formData.nombre || !formData.apellido || !formData.email || !formData.pass) {
            setError('Todos los campos son obligatorios')
            setLoading(false)
            return
        }

        // Validación de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(formData.email)) {
            setError('Por favor ingresa un email válido')
            setLoading(false)
            return
        }

        // Validación de contraseña (mínimo 6 caracteres)
        if (formData.pass.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres')
            setLoading(false)
            return
        }

        try {
            const response = await fetch('http://localhost:3000/registro', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                setSuccess('Usuario registrado exitosamente')
                // Limpiar formulario
                setFormData({
                    nombre: '',
                    apellido: '',
                    email: '',
                    pass: ''
                })
                // Redirigir al login después de 2 segundos
                setTimeout(() => {
                    navigate('/login')
                }, 2000)
            } else {
                setError(data.message || 'Error al registrar usuario')
            }
        } catch (error) {
            setError('Error de conexión con el servidor')
            console.error('Error:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='h-full grid place-content-center w-full'>
            <NavLink 
                className='flex fixed top-6 left-5 items-center gap-2 bg-slate-700 p-3 rounded text-white transition ease-in-out duration-300 hover:drop-shadow-2xl' 
                style={{fontSize: "16px"}} 
                to='/login'
            >
                <IonIcon icon={arrowBackOutline} /> <p>Regresar</p>
            </NavLink>
            
            <h1 className='text-3xl text-center font-semibold'>Registro</h1>
            
            <form onSubmit={manejoBoton} className='bg-white p-6 rounded grid gap-4 shadow-2xl mt-5' style={{width: "550px"}}>
                {/* Mensajes de error y éxito */}
                {error && (
                    <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded'>
                        {error}
                    </div>
                )}
                {success && (
                    <div className='bg-slate-100 border border-slate-700 text-slate-900 px-4 py-3 rounded'>
                        {success}
                    </div>
                )}

                <div className="flex flex-wrap gap-4">
                    <div className='grid gap-2'>
                        <span className='font-semibold'>Nombre</span>
                        <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full'>
                            <IonIcon icon={person} className='text-lg' />
                            <input 
                                type="text" 
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400'
                                disabled={loading}
                            />
                        </div>
                    </div>
                    
                    <div className='grid gap-2'>
                        <span className='font-semibold'>Apellido</span>
                        <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full'>
                            <IonIcon icon={person} className='text-lg' />
                            <input 
                                type="text" 
                                name="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400'
                                disabled={loading}
                            />
                        </div>
                    </div>
                    
                    <div className='grid gap-2'>
                        <span className='font-semibold'>Email</span>
                        <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full'>
                            <IonIcon icon={person} className='text-lg' />
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400'
                                disabled={loading}
                            />
                        </div>
                    </div>
                    
                    <div className='grid gap-2'>
                        <span className='font-semibold'>Contraseña</span>
                        <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full relative'>
                            <IonIcon icon={lockClosed} className='text-lg' />
                            <input 
                                type={viewPassword ? 'text' : 'password'} 
                                name="pass"
                                value={formData.pass}
                                onChange={handleChange}
                                className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400'
                                disabled={loading}
                            />
                            <IonIcon 
                                icon={viewPassword ? eyeOff : eye} 
                                className="absolute right-0 cursor-pointer" 
                                onClick={() => setViewPassword(!viewPassword)} 
                            />
                        </div>
                    </div>
                </div>
                
                <button 
                    type="submit"
                    className='mt-3 bg-slate-700 text-white p-3 rounded cursor-pointer font-semibold transition ease-in hover:bg-slate-900 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed'
                    disabled={loading}
                >
                    {loading ? 'Registrando...' : 'Registrar'} <IonIcon icon={logOut} className='text-2xl'/>
                </button>
            </form>
        </div>
    )
}

export default Registro