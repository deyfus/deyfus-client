import { ArrowLeft, Save, Image } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export function CreateProduct() {
  useDocumentTitle('Crear Producto');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    cost: '',
    category: '',
    stock: '',
    size: '',
    material: 'Cuero Genuino',
    color: '',
    image: null as File | null
  });

  const categories = ['Botines', 'Zapatos Formales', 'Casuales', 'Sandalias', 'Botas', 'Deportivos', 'Mocasines'];
  const sizes = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'];
  const colors = ['Negro', 'Marrón', 'Café', 'Natural', 'Blanco', 'Azul', 'Rojo'];
  const materials = ['Cuero Genuino', 'Cuero Sintético', 'Gamuza', 'Charol'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Calzado creado:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Button 
          variant="ghost" 
          size="icon" 
          asChild 
          className="text-gray-600 hover:bg-gray-100 active:bg-gray-200"
        >
          <Link to="/products">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Nuevo Calzado</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Agrega un nuevo calzado de cuero al inventario
          </p>
        </div>
      </div>

      {/* Formulario */}
      <Card className="border border-gray-200 shadow-sm bg-white">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Columna Izquierda - Información del Calzado */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                    Información del Calzado
                  </h2>

                  {/* Nombre */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium">Modelo del Calzado *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Ej: Botín Cuero Negro Clásico"
                      className="border-gray-300 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Descripción */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="description" className="text-gray-700 font-medium">Descripción</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Describe las características del calzado..."
                      className="border-gray-300 focus:ring-2 focus:ring-amber-500 resize-none"
                    />
                  </div>

                  {/* Categoría */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="category" className="text-gray-700 font-medium">Categoría *</Label>
                    <Select value={formData.category} onValueChange={(v) => handleSelectChange('category', v)}>
                      <SelectTrigger className="border-gray-300 focus:ring-2 focus:ring-amber-500">
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-200 shadow-lg">
                        {categories.map(cat => (
                          <SelectItem 
                            key={cat} 
                            value={cat}
                            className="focus:bg-gray-100"
                          >
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Material */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="material" className="text-gray-700 font-medium">Material *</Label>
                    <Select value={formData.material} onValueChange={(v) => handleSelectChange('material', v)}>
                      <SelectTrigger className="border-gray-300 focus:ring-2 focus:ring-amber-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-200 shadow-lg">
                        {materials.map(mat => (
                          <SelectItem 
                            key={mat} 
                            value={mat}
                            className="focus:bg-gray-100"
                          >
                            {mat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Columna Derecha - Especificaciones */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                    Especificaciones
                  </h2>

                  {/* Precio */}
                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-gray-700 font-medium">Precio de Venta *</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="border-gray-300 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Costo */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="cost" className="text-gray-700 font-medium">Costo de Producción *</Label>
                    <Input
                      id="cost"
                      name="cost"
                      type="number"
                      value={formData.cost}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="border-gray-300 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Talla */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="size" className="text-gray-700 font-medium">Talla *</Label>
                    <Select value={formData.size} onValueChange={(v) => handleSelectChange('size', v)}>
                      <SelectTrigger className="border-gray-300 focus:ring-2 focus:ring-amber-500">
                        <SelectValue placeholder="Selecciona talla" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-200 shadow-lg">
                        {sizes.map(size => (
                          <SelectItem 
                            key={size} 
                            value={size}
                            className="focus:bg-gray-100"
                          >
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Color */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="color" className="text-gray-700 font-medium">Color *</Label>
                    <Select value={formData.color} onValueChange={(v) => handleSelectChange('color', v)}>
                      <SelectTrigger className="border-gray-300 focus:ring-2 focus:ring-amber-500">
                        <SelectValue placeholder="Selecciona color" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-200 shadow-lg">
                        {colors.map(color => (
                          <SelectItem 
                            key={color} 
                            value={color}
                            className="focus:bg-gray-100"
                          >
                            {color}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Stock */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="stock" className="text-gray-700 font-medium">Stock Inicial *</Label>
                    <Input
                      id="stock"
                      name="stock"
                      type="number"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                      min="0"
                      placeholder="0"
                      className="border-gray-300 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  {/* Imagen */}
                  <div className="space-y-2 mt-6">
                    <Label htmlFor="image-upload" className="text-gray-700 font-medium">Imagen del Calzado</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-amber-500 transition-colors cursor-pointer">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Image className="mx-auto text-gray-400 mb-3 h-8 w-8" />
                        <p className="text-gray-900 font-medium">
                          {formData.image ? formData.image.name : 'Haz clic para subir imagen'}
                        </p>
                        <p className="text-gray-500 text-sm mt-1">
                          PNG, JPG, JPEG (Max. 5MB)
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 pt-8 border-t border-gray-200">
              <Button 
                variant="outline" 
                asChild 
                className="border-gray-300 text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              >
                <Link to="/products">Cancelar</Link>
              </Button>
              <Button
                type="submit"
                className="gap-2 bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold transition-all active:bg-amber-700"
              >
                <Save className="h-4 w-4" />
                Crear Calzado
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}