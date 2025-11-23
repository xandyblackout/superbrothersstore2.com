import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Filter, Grid, List } from 'lucide-react';

const KidsShirts = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filterSize, setFilterSize] = useState('all');
  const [filterAge, setFilterAge] = useState('all');

  const products = [
    {
      id: 7,
      name: 'Camiseta Infantil Super Herói',
      price: 39.90,
      originalPrice: 45.90,
      image: '/api/placeholder/300/300',
      rating: 4.9,
      reviews: 87,
      sizes: ['2', '4', '6', '8', '10'],
      ageRange: '2-10 anos',
      colors: ['Azul', 'Vermelho', 'Verde'],
      isNew: true,
      isOnSale: true
    },
    {
      id: 8,
      name: 'Camiseta Infantil Dinossauros',
      price: 42.90,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 134,
      sizes: ['2', '4', '6', '8', '10', '12'],
      ageRange: '2-12 anos',
      colors: ['Verde', 'Marrom', 'Azul'],
      isNew: false,
      isOnSale: false
    },
    {
      id: 9,
      name: 'Camiseta Infantil Carros de Corrida',
      price: 37.90,
      originalPrice: 44.90,
      image: '/api/placeholder/300/300',
      rating: 4.7,
      reviews: 96,
      sizes: ['4', '6', '8', '10'],
      ageRange: '4-10 anos',
      colors: ['Vermelho', 'Azul', 'Preto'],
      isNew: false,
      isOnSale: true
    },
    {
      id: 10,
      name: 'Camiseta Infantil Animais da Floresta',
      price: 41.90,
      image: '/api/placeholder/300/300',
      rating: 4.6,
      reviews: 78,
      sizes: ['2', '4', '6', '8'],
      ageRange: '2-8 anos',
      colors: ['Verde', 'Marrom', 'Bege'],
      isNew: true,
      isOnSale: false
    },
    {
      id: 11,
      name: 'Camiseta Infantil Espaço Sideral',
      price: 44.90,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 112,
      sizes: ['4', '6', '8', '10', '12'],
      ageRange: '4-12 anos',
      colors: ['Azul Escuro', 'Preto', 'Roxo'],
      isNew: false,
      isOnSale: false
    },
    {
      id: 12,
      name: 'Camiseta Infantil Piratas',
      price: 38.90,
      originalPrice: 46.90,
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviews: 89,
      sizes: ['2', '4', '6', '8', '10'],
      ageRange: '2-10 anos',
      colors: ['Preto', 'Vermelho', 'Marrom'],
      isNew: false,
      isOnSale: true
    }
  ];

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-gray-200 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-green-500 text-white px-2 py-1 text-xs font-semibold rounded">
              NOVO
            </span>
          )}
          {product.isOnSale && (
            <span className="bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
              OFERTA
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
        </div>
        <div className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
        </div>
        <div className="mb-3">
          <p className="text-sm text-gray-600 mb-1">Tamanhos (idade):</p>
          <div className="flex gap-1 flex-wrap">
            {product.sizes.map((size) => (
              <span key={size} className="border border-gray-300 px-2 py-1 text-xs rounded">
                {size}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">{product.ageRange}</p>
        </div>
        <Link
          to={`/produto/${product.id}`}
          className="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-lg font-semibold transition-colors block text-center"
        >
          Ver Produto
        </Link>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Camisetas Infantis para Meninos</h1>
        <p className="text-gray-600">
          Camisetas divertidas e confortáveis para os pequenos, com estampas que eles vão adorar!
        </p>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-4">
            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ordenar por:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="featured">Destaques</option>
                <option value="price-low">Menor Preço</option>
                <option value="price-high">Maior Preço</option>
                <option value="newest">Mais Novos</option>
                <option value="rating">Melhor Avaliados</option>
              </select>
            </div>

            {/* Size Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tamanho:
              </label>
              <select
                value={filterSize}
                onChange={(e) => setFilterSize(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Todos</option>
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="6">6</option>
                <option value="8">8</option>
                <option value="10">10</option>
                <option value="12">12</option>
              </select>
            </div>

            {/* Age Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Faixa Etária:
              </label>
              <select
                value={filterAge}
                onChange={(e) => setFilterAge(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Todas</option>
                <option value="2-4">2-4 anos</option>
                <option value="4-8">4-8 anos</option>
                <option value="8-12">8-12 anos</option>
              </select>
            </div>
          </div>

          {/* View Mode */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Visualização:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${
                viewMode === 'grid'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${
                viewMode === 'list'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className={`grid gap-6 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1'
      }`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
          Carregar Mais Produtos
        </button>
      </div>

      {/* Size Guide */}
      <div className="mt-16 bg-blue-50 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Guia de Tamanhos Infantis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Tamanho</th>
                <th className="text-left py-2">Idade</th>
                <th className="text-left py-2">Altura (cm)</th>
                <th className="text-left py-2">Peso (kg)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2">2</td>
                <td className="py-2">2 anos</td>
                <td className="py-2">86-92</td>
                <td className="py-2">12-14</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">4</td>
                <td className="py-2">4 anos</td>
                <td className="py-2">98-104</td>
                <td className="py-2">15-17</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">6</td>
                <td className="py-2">6 anos</td>
                <td className="py-2">110-116</td>
                <td className="py-2">18-21</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">8</td>
                <td className="py-2">8 anos</td>
                <td className="py-2">122-128</td>
                <td className="py-2">22-25</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">10</td>
                <td className="py-2">10 anos</td>
                <td className="py-2">134-140</td>
                <td className="py-2">26-30</td>
              </tr>
              <tr>
                <td className="py-2">12</td>
                <td className="py-2">12 anos</td>
                <td className="py-2">146-152</td>
                <td className="py-2">31-36</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KidsShirts;

