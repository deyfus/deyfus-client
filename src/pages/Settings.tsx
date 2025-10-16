import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function Settings() {
  useDocumentTitle("Configuración");
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">
        Configuración
      </h1>
      <p className="text-[#718096] mt-2">
        Página de configuración en desarrollo
      </p>
    </div>
  );
}
