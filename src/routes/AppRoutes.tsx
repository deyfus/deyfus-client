import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { Dashboard } from '../pages/Dashboard';
import { Products } from '../pages/Products';
import { CreateProduct } from '../pages/CreateProduct';
import { Inventory } from '../pages/Inventory';
import { Sales } from '../pages/Sales';
import { Finance } from '../pages/Finance';
import { Branches } from '../pages/Branches';
import { Settings } from '../pages/Settings';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        
        {/* 🏠 Inicio / Dashboard */}
        <Route index element={<Dashboard />} />
        {/* ❌ ELIMINA ESTA LÍNEA - ES DUPLICADO */}
        {/* <Route path="dashboard" element={<Dashboard />} /> */}

        {/* 🛍️ Productos */}
        <Route path="products">
          <Route index element={<Products />} />
          <Route path="create" element={<CreateProduct />} />
        </Route>

        {/* 📦 Inventario */}
        <Route path="inventory" element={<Inventory />} />

        {/* 💰 Ventas */}
        <Route path="sales" element={<Sales />} />

        {/* 📊 Finanzas */}
        <Route path="finance" element={<Finance />} />

        {/* 🏢 Sucursales */}
        <Route path="branches" element={<Branches />} />

        {/* ⚙️ Configuración */}
        <Route path="settings" element={<Settings />} />
        
      </Route>
    </Routes>
  );
}