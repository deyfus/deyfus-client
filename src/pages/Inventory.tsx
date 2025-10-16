import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Inventory() {
  useDocumentTitle('Inventario');
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">Inventario</h1>
      <p className="text-[#718096] mt-2">Control de stock y movimientos</p>
    </div>
  );
}
