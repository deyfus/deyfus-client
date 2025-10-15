import { Plus, Search, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '@/components/ui/badge';

export function Products() {
  useDocumentTitle('Productos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const products = [
    { 
      id: 1, 
      name: 'Botín Cuero Negro', 
      description: 'Botín de cuero genuino, suela de goma', 
      category: 'Botines', 
      price: 185.99, 
      stock: 15, 
      status: 'Activo'
    },
    { 
      id: 2, 
      name: 'Zapato Formal Marrón', 
      description: 'Zapato de vestir, cuero acabado brillante', 
      category: 'Formales', 
      price: 149.99, 
      stock: 8, 
      status: 'Activo'
    },
    { 
      id: 3, 
      name: 'Mocasín Clásico', 
      description: 'Mocasín casual de cuero suave', 
      category: 'Casuales', 
      stock: 0, 
      price: 99.99, 
      status: 'Inactivo'
    },
    { 
      id: 4, 
      name: 'Sandalia Cuero Natural', 
      description: 'Sandalia verano, cuero natural', 
      category: 'Sandalias', 
      price: 79.99, 
      stock: 12, 
      status: 'Activo'
    },
    { 
      id: 5, 
      name: 'Bota Vaquera Café', 
      description: 'Bota estilo western, cuero encerado', 
      category: 'Botas', 
      price: 229.99, 
      stock: 6, 
      status: 'Activo'
    }
  ];

  const categories = ['Todos', 'Botines', 'Formales', 'Casuales', 'Sandalias', 'Botas'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'Todos' || 
                           product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleView = (productId: number) => {
    console.log('Ver producto:', productId);
  };

  const handleEdit = (productId: number) => {
    console.log('Editar producto:', productId);
  };

  const handleDelete = (productId: number) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      console.log('Eliminar producto:', productId);
    }
  };

  return (
    <div className="space-y-4 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Productos</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">Gestión de calzados de cuero</p>
        </div>
        <Button 
          asChild 
          className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold transition-all active:bg-amber-700"
        >
          <Link to="/products/create" className="flex items-center gap-2">
            <Plus size={16} />
            Nuevo Calzado
          </Link>
        </Button>
      </div>

      {/* Barra de Búsqueda */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Buscar calzados por nombre o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
            />
          </div>
          
          {/* Select de shadcn/ui */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[200px] bg-white border-gray-300 focus:ring-2 focus:ring-amber-500">
              <SelectValue placeholder="Todas las categorías" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-200 shadow-lg">
              <SelectItem value="Todos" className="focus:bg-gray-100">Todas las categorías</SelectItem>
              {categories.filter(cat => cat !== 'Todos').map(cat => (
                <SelectItem key={cat} value={cat} className="focus:bg-gray-100">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tabla Responsive */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Vista de escritorio - Tabla */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Calzado
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categoría
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Precio
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 sm:px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{product.description}</p>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className="text-gray-600 text-sm">{product.category}</span>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <p className="font-medium text-gray-900 text-sm">${product.price}</p>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`text-sm ${
                      product.stock > 10 
                        ? 'text-green-600' 
                        : product.stock > 0 
                        ? 'text-amber-600' 
                        : 'text-red-600'
                    }`}>
                      {product.stock} pares
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    {/* ✅ BADGE DE SHADCN - NUEVO */}
                    <Badge variant={product.status === 'Activo' ? 'default' : 'secondary'}>
                      {product.status}
                    </Badge>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 hover:bg-gray-100 active:bg-gray-200"
                          >
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent 
                          align="end" 
                          className="w-48 bg-white border border-gray-200 shadow-lg"
                        >
                          <DropdownMenuItem 
                            onClick={() => handleView(product.id)}
                            className="flex items-center gap-2 cursor-pointer focus:bg-gray-100"
                          >
                            <Eye size={16} />
                            Ver detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleEdit(product.id)}
                            className="flex items-center gap-2 cursor-pointer focus:bg-gray-100"
                          >
                            <Edit size={16} />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDelete(product.id)}
                            className="flex items-center gap-2 cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                          >
                            <Trash2 size={16} />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Vista móvil - Cards */}
        <div className="md:hidden space-y-3 p-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{product.description}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0 hover:bg-gray-100 active:bg-gray-200"
                    >
                      <MoreVertical size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent 
                    align="end" 
                    className="w-48 bg-white border border-gray-200 shadow-lg"
                  >
                    <DropdownMenuItem 
                      onClick={() => handleView(product.id)}
                      className="flex items-center gap-2 cursor-pointer focus:bg-gray-100"
                    >
                      <Eye size={16} />
                      Ver detalles
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => handleEdit(product.id)}
                      className="flex items-center gap-2 cursor-pointer focus:bg-gray-100"
                    >
                      <Edit size={16} />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center gap-2 cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                    >
                      <Trash2 size={16} />
                      Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-500">Categoría:</span>
                  <p className="text-gray-900 font-medium">{product.category}</p>
                </div>
                <div>
                  <span className="text-gray-500">Precio:</span>
                  <p className="text-gray-900 font-medium">${product.price}</p>
                </div>
                <div>
                  <span className="text-gray-500">Stock:</span>
                  <p className={`font-medium ${
                    product.stock > 10 
                      ? 'text-green-600' 
                      : product.stock > 0 
                      ? 'text-amber-600' 
                      : 'text-red-600'
                  }`}>
                    {product.stock} pares
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Estado:</span>
                  {/* ✅ BADGE DE SHADCN - NUEVO */}
                  <Badge variant={product.status === 'Activo' ? 'default' : 'secondary'}>
                    {product.status}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
            <span className="text-center sm:text-left">
              Mostrando {filteredProducts.length} de {products.length} calzados
            </span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled className="border-gray-300">
                ← Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-amber-500 text-gray-900 border-amber-500 font-semibold">
                1
              </Button>
              <Button variant="outline" size="sm" className="border-gray-300">
                Siguiente →
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
        <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <p className="text-lg sm:text-xl font-semibold text-gray-900">{products.length}</p>
          <p className="text-gray-500 text-xs sm:text-sm">Total Calzados</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <p className="text-lg sm:text-xl font-semibold text-green-600">
            {products.filter(p => p.status === 'Activo').length}
          </p>
          <p className="text-gray-500 text-xs sm:text-sm">Activos</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <p className="text-lg sm:text-xl font-semibold text-amber-600">
            {products.filter(p => p.stock < 5 && p.stock > 0).length}
          </p>
          <p className="text-gray-500 text-xs sm:text-sm">Stock Bajo</p>
        </div>
      </div>
    </div>
  );
}