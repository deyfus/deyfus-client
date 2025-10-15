import { AppSidebar } from './AppSidebar';
import { Outlet } from 'react-router-dom';

export function MainLayout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Simple - Sin estado mobile por ahora */}
      <AppSidebar />
      
      {/* Contenido Principal */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}