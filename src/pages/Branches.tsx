import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Branches() {
  useDocumentTitle('Sucursales');
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">Sucursales</h1>
      <p className="text-[#718096] mt-2">Página de sucursales en desarrollo</p>
    </div>
  );
}
