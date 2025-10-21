import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useState } from "react"

// Esquema de validación con Zod
const forgotPasswordSchema = z.object({
  email: z.string().email("Email inválido").min(1, "El email es requerido")
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema)
  })

  // Consumimos el endpoint real de recuperación de contraseña
  const onSubmit = async (data: ForgotPasswordForm) => {
    setIsLoading(true)
    try {
      // Llamada real al endpoint de recuperación
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      if (!res.ok) {
        throw new Error("No se pudo enviar el correo")
      }
      // Si todo sale bien, mostramos el mensaje de éxito
      setIsSubmitted(true)
    } catch (error) {
      // Puedes mostrar un mensaje de error aquí si lo deseas
      // Por ejemplo: setError("root", { message: "No se pudo enviar el correo" })
      console.error("Error:", error)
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
            {!isSubmitted ? (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold text-[#213443] mb-2">
                    Recuperar Contraseña
                  </h2>
                  <p className="text-[#3E607B] text-sm">
                    Ingresa tu correo para recibir instrucciones de recuperación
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
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#213443] to-[#2B4357] hover:from-[#2B4357] hover:to-[#213443] text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Enviando...
                      </div>
                    ) : (
                      "Enviar instrucciones"
                    )}
                  </Button>
                  <div className="text-center pt-2">
                    <p className="text-[#3E607B] text-xs">
                      ¿Recordaste tu contraseña?{" "}
                      <Link 
                        to="/login" 
                        className="text-[#213443] hover:text-[#2B4357] font-semibold hover:underline transition-colors"
                      >
                        Volver al inicio de sesión
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#213443] mb-2">
                    Instrucciones Enviadas
                  </h3>
                  <p className="text-[#3E607B] text-sm mb-6">
                    Hemos enviado un correo con las instrucciones para restablecer tu contraseña.
                  </p>
                </div>
                <div className="space-y-3">
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="w-full bg-gradient-to-r from-[#213443] to-[#2B4357] hover:from-[#2B4357] hover:to-[#213443] text-white font-semibold py-3 rounded-xl transition-all duration-300"
                  >
                    Reenviar instrucciones
                  </Button>
                  <Link to="/login" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-[#213443] text-[#213443] hover:bg-[#213443] hover:text-white font-semibold py-3 rounded-xl transition-all duration-300"
                    >
                      Volver al inicio de sesión
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Panel derecho - Seguridad y recuperación */}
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-2.485 2.015-4.5 4.5-4.5S21 8.515 21 11s-2.015 4.5-4.5 4.5S12 13.485 12 11zm0 0v6m0 0H9m3 0h3m-6 0a9 9 0 110-18 9 9 0 010 18z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#213443] mb-3">
                Recupera tu Acceso
              </h3>
              <p className="text-[#3E607B] text-sm leading-relaxed">
                Restablece tu contraseña de forma rápida y segura.  
                Protegemos tus datos con cifrado avanzado.
              </p>
            </div>

            {/* Pasos visuales */}
            <div className="space-y-4 mb-6">
              {[
                {
                  step: "1",
                  title: "Ingresa tu correo",
                  description: "Usa el email con el que registraste tu cuenta"
                },
                {
                  step: "2",
                  title: "Verifica tu identidad",
                  description: "Recibirás un enlace seguro para restablecer tu contraseña"
                },
                {
                  step: "3",
                  title: "Crea una nueva contraseña",
                  description: "Elige una clave fuerte y única para mayor seguridad"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center border border-[#706525] font-semibold text-[#213443] text-xs">
                    {item.step}
                  </div>
                  <div>
                    <div className="text-[#213443] font-semibold text-sm mb-1">
                      {item.title}
                    </div>
                    <div className="text-[#3E607B] text-xs leading-snug">
                      {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Beneficios / seguridad */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#706525]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  ),
                  title: "Encriptado SSL"
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#706525]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ),
                  title: "Validación Segura"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-200"
                >
                  {item.icon}
                  <span className="text-[#3E607B] text-xs font-medium">{item.title}</span>
                </div>
              ))}
            </div>

            {/* Footer / soporte */}
            <div className="text-center mt-6 pt-4 border-t border-[#3E607B]/30">
              <p className="text-[#3E607B] text-xs leading-relaxed">
                ¿Necesitas ayuda?  
                <br />
                Escríbenos a <span className="font-semibold text-[#706525]">soporte@deyfus.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}