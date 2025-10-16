import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Finance() {
  useDocumentTitle('Finanzas');
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">Finanzas</h1>
      <p className="text-[#718096] mt-2">Página de finanzas en desarrollo</p>
    </div>
  );
}
