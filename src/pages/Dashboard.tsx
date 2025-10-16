import {
  Footprints,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  ShoppingCart,
  Store,
} from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
export function Dashboard() {
  useDocumentTitle("Dashboard");
  const metrics = [
    {
      title: "Total Calzados",
      value: "89",
      icon: Footprints,
      change: "+8%",
      description: "Modelos en inventario",
    },
    {
      title: "Ventas del Mes",
      value: "$12,850",
      icon: DollarSign,
      change: "+15%",
      description: "Ingresos totales",
    },
    {
      title: "Stock Bajo",
      value: "5",
      icon: AlertTriangle,
      change: "+2",
      description: "Modelos por reabastecer",
    },
    {
      title: "Sucursales",
      value: "2",
      icon: Store,
      change: "+0",
      description: "Tiendas activas",
    },
  ];

  const lowStockProducts = [
    { id: 1, name: "Botín Cuero Negro 42", currentStock: 2, minStock: 8 },
    { id: 2, name: "Zapato Formal Marrón 40", currentStock: 3, minStock: 10 },
    { id: 3, name: "Mocasín Clásico 41", currentStock: 0, minStock: 6 },
  ];

  const recentSales = [
    {
      id: 1,
      product: "Botín Cuero Café 43",
      amount: "$185.99",
      time: "Hoy 14:30",
    },
    {
      id: 2,
      product: "Zapato Oficina Negro 39",
      amount: "$129.99",
      time: "Hoy 11:15",
    },
    {
      id: 3,
      product: "Sandalia Cuero Natural 38",
      amount: "$89.99",
      time: "Ayer 16:45",
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
         <h1 className="text-2xl sm:text-3xl font-bold text-[#2D3748]">
           Dashboard
         </h1>
         <p className="text-[#718096] mt-1 sm:mt-2 text-sm sm:text-base">
           Calzados Deyfus - Gestión de calzados de cuero
         </p>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
             <div
               key={index}
               className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E8F0] p-4 sm:p-6 hover:shadow-sm transition-shadow"
             >
               <div className="flex items-start justify-between mb-3 sm:mb-4">
                 <div className="bg-[#F7FAFC] p-2 sm:p-3 rounded-lg sm:rounded-xl">
                   <Icon className="text-[#1E3A5F]" size={20} />
                </div>
                <span
                  className={`text-xs sm:text-sm font-medium px-2 py-1 rounded-full ${
                    metric.change.startsWith("+")
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {metric.change}
                </span>
              </div>
               <h3 className="text-xl sm:text-2xl font-bold text-[#2D3748] mb-1">
                 {metric.value}
               </h3>
               <p className="text-[#2D3748] font-semibold mb-1 text-sm sm:text-base">
                 {metric.title}
               </p>
               <p className="text-[#718096] text-xs sm:text-sm">
                 {metric.description}
               </p>
            </div>
          );
        })}
      </div>

      {/* Contenido en 2 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Alertas de Stock */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="bg-amber-50 p-2 rounded-lg">
              <AlertTriangle className="text-amber-600" size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#2D3748]">
                Stock por Agotarse
              </h2>
              <p className="text-[#718096] text-xs sm:text-sm">
                Calzados que necesitan reposición
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {lowStockProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 bg-[#F7FAFC] rounded-lg border border-[#E2E8F0]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      product.currentStock === 0 ? "bg-red-500" : "bg-amber-500"
                    }`}
                  ></div>
                  <div>
                    <p className="font-medium text-[#2D3748] text-sm">
                      {product.name}
                    </p>
                    <p className="text-[#718096] text-xs">
                      Mínimo: {product.minStock} pares
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm font-medium ${
                    product.currentStock === 0
                      ? "text-red-600"
                      : "text-amber-600"
                  }`}
                >
                  {product.currentStock} pares
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Ventas Recientes */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E8F0] p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="bg-green-50 p-2 rounded-lg">
              <ShoppingCart className="text-green-600" size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#2D3748]">
                Ventas Recientes
              </h2>
              <p className="text-[#718096] text-xs sm:text-sm">
                Últimas ventas registradas
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {recentSales.map((sale) => (
              <div
                key={sale.id}
                className="flex items-center justify-between p-3 bg-[#F7FAFC] rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium text-[#2D3748] text-sm">
                    {sale.product}
                  </p>
                  <p className="text-[#718096] text-xs">{sale.time}</p>
                </div>
                <span className="font-semibold text-green-600 text-sm">
                  {sale.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gráfico */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-primary-200 p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <div className="bg-[#1E3A5F] bg-opacity-10 p-2 rounded-lg">
            <TrendingUp className="text-[#1E3A5F]" size={20} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-primary-800">
              Ventas por Categoría
            </h2>
            <p className="text-primary-400 text-xs sm:text-sm">
              Distribución de ventas últimos 30 días
            </p>
          </div>
        </div>

        <div className="h-48 sm:h-64 bg-[#F7FAFC] rounded-xl flex items-center justify-center border border-[#E2E8F0]">
          <div className="text-center text-[#718096]">
            <Footprints size={32} className="mx-auto mb-2" />
            <p className="font-medium text-sm">Botines: 45%</p>
            <p className="text-xs mt-1">
              Zapatos Formales: 30% | Sandalias: 25%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
