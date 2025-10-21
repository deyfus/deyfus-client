import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useState } from "react"
import API_ENDPOINTS from "@/config/api"

// Esquema de validación con Zod
const registerSchema = z.object({
  fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50, "El nombre es demasiado largo"),
  email: z.string().email("Email inválido").min(1, "El email es requerido"),
  password: z.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Debe contener mayúsculas, minúsculas y números"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"]
})

type RegisterForm = z.infer<typeof registerSchema>

export default function Register() {
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  })

  // Aquí consumimos el endpoint de registro del backend
  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true)
    try {
      const res = await fetch(API_ENDPOINTS.AUTH.REGISTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          password: data.password
        })
      })
      
      const result = await res.json()
      
      if (!res.ok) {
        throw new Error(result.error || "Error al registrar el usuario")
      }
      
      // ✅ Mostrar mensaje de éxito
      setSuccessMessage("✅ Usuario registrado exitosamente")

      // Redirigir al login después de 2s
      setTimeout(() => {
        window.location.href = "/login"
      }, 2000)

    } catch (error: any) {
      setError("root", { 
        message: error.message || "Error al crear la cuenta. Intenta nuevamente." 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-[#f5f8fa] to-[#e3eaf3]">
      {/* Panel izquierdo - Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          {/* Logo y marca */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-[#213443] to-[#2B4357] rounded-2xl flex items-center justify-center shadow-lg border-4 border-[#3E607B]">
                <img 
                  src="/img/deyfus.jpg" 
                  alt="Deyfus Logo" 
                  className="w-16 h-16 object-contain rounded-xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    fallback?.classList.remove('hidden')
                  }}
                />
                <div className="hidden text-white text-3xl font-bold">D</div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[#213443] mb-2">DEYFUS</h1>
            <p className="text-[#3E607B] font-medium">Inventory Management</p>
          </div>

          {/* Formulario */}
          <div>
            <div className="text-center mb-8">
              <h2 className="text-xl font-bold text-[#213443] mb-2">
                Crear una cuenta
              </h2>
              <p className="text-[#3E607B] text-sm">
                Regístrate para acceder al sistema
              </p>
            </div>

            {/* ✅ Mensaje de éxito */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 mb-4 flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm font-medium">{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <Label htmlFor="fullName" className="text-sm font-semibold text-[#2B4357] mb-2 block">
                  Nombre completo
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Juan Pérez"
                  className={`w-full bg-white border-[#3E607B] text-[#213443] rounded-xl px-4 py-3 ${
                    errors.fullName 
                      ? "border-red-500 focus:border-red-500" 
                      : "focus:border-[#213443] focus:ring-[#213443]/20"
                  } transition-colors duration-200 shadow-sm`}
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-2">{errors.fullName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-semibold text-[#2B4357] mb-2 block">
                  Correo electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ejemplo@empresa.com"
                  className={`w-full bg-white border-[#3E607B] text-[#213443] rounded-xl px-4 py-3 ${
                    errors.email 
                      ? "border-red-500 focus:border-red-500" 
                      : "focus:border-[#213443] focus:ring-[#213443]/20"
                  } transition-colors duration-200 shadow-sm`}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-2">{errors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="password" className="text-sm font-semibold text-[#2B4357] mb-2 block">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-white border-[#3E607B] text-[#213443] rounded-xl px-4 py-3 ${
                    errors.password 
                      ? "border-red-500 focus:border-red-500" 
                      : "focus:border-[#213443] focus:ring-[#213443]/20"
                  } transition-colors duration-200 shadow-sm`}
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-2">{errors.password.message}</p>
                )}
                <div className="text-xs text-[#3E607B] mt-1">
                  Mínimo 8 caracteres con mayúsculas, minúsculas y números
                </div>
              </div>
              <div>
                <Label htmlFor="confirmPassword" className="text-sm font-semibold text-[#2B4357] mb-2 block">
                  Confirmar contraseña
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-white border-[#3E607B] text-[#213443] rounded-xl px-4 py-3 ${
                    errors.confirmPassword 
                      ? "border-red-500 focus:border-red-500" 
                      : "focus:border-[#213443] focus:ring-[#213443]/20"
                  } transition-colors duration-200 shadow-sm`}
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-2">{errors.confirmPassword.message}</p>
                )}
              </div>

              {errors.root && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-red-700 text-xs">{errors.root.message}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#213443] to-[#2B4357] hover:from-[#2B4357] hover:to-[#213443] text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    Creando cuenta...
                  </div>
                ) : (
                  "Registrarse"
                )}
              </Button>

              <div className="text-center pt-2">
                <p className="text-[#3E607B] text-xs">
                  ¿Ya tienes una cuenta?{" "}
                  <Link 
                    to="/login" 
                    className="text-[#213443] hover:text-[#2B4357] font-semibold hover:underline transition-colors"
                  >
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Panel derecho - Información */}
      <div className="w-full lg:w-1/2 bg-gradient-to-br from-[#213443] to-[#3E607B] flex items-center justify-center p-8 lg:p-12 relative overflow-hidden">
        {/* Fondos decorativos */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#2B4357] rounded-full -translate-y-32 translate-x-32 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#3E607B] rounded-full translate-y-24 -translate-x-24 opacity-20 blur-2xl"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30 p-8 transition-transform duration-500 hover:scale-[1.02]">

            {/* Encabezado */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#213443] rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#706525] shadow-md">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#213443] mb-3">
                Regístrate y Empieza a Crecer
              </h3>
              <p className="text-[#3E607B] text-sm leading-relaxed">
                Accede a herramientas profesionales de gestión, automatización y control de inventarios.
              </p>
            </div>

            {/* Características */}
            <div className="space-y-3 mb-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#706525]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v8m4-4H8" />
                    </svg>
                  ),
                  title: "Crea tu Cuenta",
                  desc: "En pocos pasos y con la máxima seguridad de datos"
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#706525]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m1 6a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "Acceso Personalizado",
                  desc: "Configura tu espacio y gestiona tus preferencias fácilmente"
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#706525]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: "Automatización Inteligente",
                  desc: "Reduce errores y mejora tus tiempos operativos"
                }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg border border-[#706525]">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-[#213443] font-semibold text-sm">{feature.title}</div>
                    <div className="text-[#3E607B] text-xs">{feature.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { value: "10K+", label: "Usuarios Activos" },
                { value: "150+", label: "Empresas" },
                { value: "99.9%", label: "Satisfacción" }
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-[#213443] rounded-xl p-3 text-center border border-[#706525] hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-white font-bold text-lg mb-1">{stat.value}</div>
                  <div className="text-[#3E607B] text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center mt-6 pt-4 border-t border-[#3E607B]/30">
              <p className="text-[#3E607B] text-xs">
                Regístrate y forma parte de <span className="text-[#706525] font-semibold">la nueva generación</span> de gestión digital
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
