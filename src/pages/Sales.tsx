import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Sales() {
  useDocumentTitle('Ventas');
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">Ventas</h1>
      <p className="text-[#718096] mt-2">Registro y gestión de ventas</p>
    </div>
  );
}
