import { IonIcon } from '@ionic/react'
import { eye, eyeOff, lockClosed, logIn, person } from 'ionicons/icons'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Login = () => {
    const [viewPassword, setViewPassword] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        pass: ''
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    const manejoBoton = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Validación básica
        if (!formData.email || !formData.pass) {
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

        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                // Guardar token y datos del usuario en localStorage
                localStorage.setItem('token', data.token)
                localStorage.setItem('usuario', JSON.stringify(data.usuario))
                
                // Redirigir al dashboard o página principal
                navigate('/dashboard') // Cambia esta ruta según tu aplicación
            } else {
                setError(data.message || 'Credenciales incorrectas')
            }
        } catch (error) {
            setError('Error de conexión con el servidor')
            console.error('Error:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='h-full flex items-center justify-center flex-col w-full'>
            <h1 className='text-3xl text-center font-semibold'>Iniciar Sesión</h1>
            <form onSubmit={manejoBoton} className='bg-white p-6 rounded grid gap-4 shadow-2xl mt-5 max-w-sm w-full'>
                {/* Mensaje de error */}
                {error && (
                    <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm'>
                        {error}
                    </div>
                )}

                <div className='grid gap-2'>
                    <span className='font-semibold'>Email</span>
                    <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full'>
                        <IonIcon icon={person} className='text-lg text-slate-900' />
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400 '
                            disabled={loading}
                            autoComplete="email"
                        />
                    </div>
                </div>

                <div className='grid gap-2'>
                    <span className='font-semibold'>Contraseña</span>
                    <div className='pt-2 pb-2 ps-2 pe-2 flex items-center gap-3 rounded w-full relative'>
                        <IonIcon icon={lockClosed} className='text-lg text-slate-900' />
                        <input 
                            type={viewPassword ? 'text' : 'password'} 
                            name="pass"
                            value={formData.pass}
                            onChange={handleChange}
                            className='ps-2 pb-1 border-b-2 outline-0 w-full focus:border-amber-400'
                            disabled={loading}
                            autoComplete="current-password"
                        />
                        <IonIcon 
                            icon={viewPassword ? eyeOff : eye} 
                            className="absolute right-0 cursor-pointer" 
                            onClick={() => setViewPassword(!viewPassword)} 
                        />
                    </div>
                </div>

                <div className='w-full'>
                    <button 
                        type="submit"
                        className='w-full mt-3 bg-slate-700 text-white p-3 rounded cursor-pointer font-semibold transition ease-in hover:bg-slate-900 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed'
                        disabled={loading}
                    >
                        {loading ? 'Ingresando...' : 'Ingresar'} <IonIcon icon={logIn} className='text-2xl'/>
                    </button>
                    <NavLink to='/registro'>
                        <button 
                            type="button"
                            className='w-full mt-3 bg-slate-700 text-white p-3 rounded cursor-pointer font-semibold transition ease-in hover:bg-slate-900 flex items-center justify-center gap-3'
                        >
                            Registrarse <IonIcon icon={logIn} className='text-2xl'/>
                        </button>
                    </NavLink>
                </div>
            </form>
        </div>
    )
}

export default Login