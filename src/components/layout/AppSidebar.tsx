import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Warehouse, 
  TrendingUp, 
  DollarSign, 
  GitBranch, 
  Settings,
  LogOut
} from 'lucide-react';

const menuItems = [
  { title: 'Dashboard', href: '/', icon: LayoutDashboard },
  { title: 'Productos', href: '/products', icon: Package },
  { title: 'Inventario', href: '/inventory', icon: Warehouse },
  { title: 'Ventas', href: '/sales', icon: TrendingUp },
  { title: 'Finanzas', href: '/finance', icon: DollarSign },
  { title: 'Sucursales', href: '/branches', icon: GitBranch },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
            <span className="text-slate-900 font-bold text-lg">D</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-white">Deyfus</h1>
            <p className="text-slate-400 text-xs">Calzado de Cuero</p>
          </div>
        </div>
      </div>

      {/* Menú Principal */}
      <div className="flex-1 px-3 pb-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 font-medium ${
                  isActive 
                    ? 'bg-amber-500 text-slate-900 shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>

        {/* Configuración */}
        <div className="mt-6 space-y-1">
          <Link
            to="/settings"
            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 font-medium ${
              location.pathname === '/settings'
                ? 'bg-white text-slate-900 shadow-md' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Settings size={20} />
            <span>Configuración</span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4">
        <div className="space-y-3">
          {/* Información Usuario */}
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800">
            <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
              <span className="text-slate-900 font-bold text-sm">L</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Leonela</p>
              <p className="text-slate-400 text-xs truncate">Administrador</p>
            </div>
          </div>

          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-800 hover:text-white rounded-lg transition-all duration-200 font-medium">
            <LogOut size={18} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </div>
  );
}