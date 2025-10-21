import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useState } from "react"
import { usePageTitle } from "@/hooks/usePageTitle"
import API_ENDPOINTS from "@/config/api"

const loginSchema = z.object({
  email: z.string().email("Email inválido").min(1, "El email es requerido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres")
})

type LoginForm = z.infer<typeof loginSchema>

export default function Login() {
  usePageTitle("Ingresar")
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true)
    setSuccessMessage(null)
    try {
      const res = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      
      const result = await res.json()
      
      if (!res.ok) {
        throw new Error(result.error || "Error al iniciar sesión")
      }
      
      // Guardar el token en localStorage
      if (result.token) {
        localStorage.setItem("token", result.token)

        // Mostrar mensaje de éxito
        setSuccessMessage("✅ Usuario autenticado correctamente")

        // Redirigir después de un pequeño delay
        setTimeout(() => {
          window.location.href = "/"
        }, 1500)
      }
    } catch (error: any) {
      setError("root", { 
        message: error.message || "Error al iniciar sesión. Intenta de nuevo." 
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
              <div className="w-28 h-28 bg-gradient-to-br from-[#213443] to-[#2B4357] rounded-2xl flex items-center justify-center shadow-lg border-4 border-[#3E607B]">
                <img 
                  src="/img/deyfus.jpg" 
                  alt="Deyfus Logo" 
                  className="w-20 h-20 object-contain rounded-xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    fallback?.classList.remove('hidden')
                  }}
                />
                <div className="hidden text-white text-4xl font-bold">D</div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[#213443] mb-2">DEYFUS</h1>
            <p className="text-[#3E607B] font-medium">Inventory Management</p>
          </div>

          {/* Formulario */}
          <div>
            <div className="text-center mb-8">
              <h2 className="text-xl font-bold text-[#213443] mb-2">
                Ingresar con mi cuenta
              </h2>
              <p className="text-[#3E607B] text-sm">
                Accede a tu plataforma de gestión
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-[#2B4357]">
                    Contraseña
                  </Label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#3E607B] hover:text-[#213443] hover:underline transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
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
              </div>

              {errors.root && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-red-700 text-xs">{errors.root.message}</p>
                </div>
              )}

              {successMessage && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <p className="text-green-700 text-sm font-medium">{successMessage}</p>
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
                    Iniciando sesión...
                  </div>
                ) : (
                  "Ingresar"
                )}
              </Button>

              <div className="text-center pt-2">
                <p className="text-[#3E607B] text-xs">
                  ¿No tienes una cuenta?{" "}
                  <Link 
                    to="/register" 
                    className="text-[#213443] hover:text-[#2B4357] font-semibold hover:underline transition-colors"
                  >
                    Crear cuenta
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Panel derecho - Información */}
      <div className="w-full lg:w-1/2 bg-gradient-to-br from-[#1F2F3D] via-[#2B4357] to-[#1E2A38] flex items-center justify-center p-8 lg:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#2B4357] rounded-full -translate-y-32 translate-x-32 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#3E607B] rounded-full translate-y-24 -translate-x-24 opacity-20 blur-2xl"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30 p-8 transition-transform duration-500 hover:scale-[1.02]">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#213443] rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#3E607B] shadow-md">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#213443] mb-3">
                Control Total de Inventario
              </h3>
              <p className="text-[#3E607B] text-sm leading-relaxed">
                Monitorea, analiza y optimiza todos tus productos en una plataforma segura y profesional.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {[
                { 
                  title: "Analytics en Tiempo Real", 
                  desc: "Métricas instantáneas y reportes automáticos"
                },
                { 
                  title: "Seguridad Enterprise", 
                  desc: "Protección avanzada y encriptación de datos"
                },
                { 
                  title: "Alto Rendimiento", 
                  desc: "Procesamiento rápido y estable"
                }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg border border-[#3E607B]">
                    <svg className="w-5 h-5 text-[#3E607B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-[#213443] font-semibold text-sm">{feature.title}</div>
                    <div className="text-[#3E607B] text-xs">{feature.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { value: "1.2K", label: "Productos" },
                { value: "98%", label: "Disponible" },
                { value: "24/7", label: "Soporte" }
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-[#213443] rounded-xl p-3 text-center border border-[#3E607B] hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-white font-bold text-lg mb-1">{stat.value}</div>
                  <div className="text-[#3E607B] text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="text-center mt-6 pt-4 border-t border-[#3E607B]/30">
              <p className="text-[#3E607B] text-xs">
                Únete a <span className="text-[#213443] font-semibold">10+ empresas</span> que confían en nosotros
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
