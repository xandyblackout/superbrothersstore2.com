import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Filter, Grid, List } from 'lucide-react';

const MensShirts = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filterSize, setFilterSize] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Camiseta Masculina Estampa Urbana',
      price: 49.90,
      originalPrice: 59.90,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 124,
      sizes: ['P', 'M', 'G', 'GG'],
      colors: ['Preto', 'Branco', 'Cinza'],
      isNew: true,
      isOnSale: true
    },
    {
      id: 2,
      name: 'Camiseta Masculina Estampa Geométrica',
      price: 54.90,
      image: '/api/placeholder/300/300',
      rating: 4.7,
      reviews: 89,
      sizes: ['P', 'M', 'G', 'GG', 'XGG'],
      colors: ['Azul', 'Verde', 'Preto'],
      isNew: false,
      isOnSale: false
    },
    {
      id: 3,
      name: 'Camiseta Masculina Estampa Vintage',
      price: 44.90,
      originalPrice: 52.90,
      image: '/api/placeholder/300/300',
      rating: 4.9,
      reviews: 156,
      sizes: ['M', 'G', 'GG'],
      colors: ['Marrom', 'Bege', 'Verde'],
      isNew: false,
      isOnSale: true
    },
    {
      id: 4,
      name: 'Camiseta Masculina Estampa Tropical',
      price: 52.90,
      image: '/api/placeholder/300/300',
      rating: 4.6,
      reviews: 73,
      sizes: ['P', 'M', 'G', 'GG'],
      colors: ['Azul', 'Verde', 'Laranja'],
      isNew: true,
      isOnSale: false
    },
    {
      id: 5,
      name: 'Camiseta Masculina Estampa Minimalista',
      price: 39.90,
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviews: 92,
      sizes: ['P', 'M', 'G', 'GG', 'XGG'],
      colors: ['Preto', 'Branco', 'Cinza'],
      isNew: false,
      isOnSale: false
    },
    {
      id: 6,
      name: 'Camiseta Masculina Estampa Abstrata',
      price: 47.90,
      originalPrice: 55.90,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 108,
      sizes: ['M', 'G', 'GG'],
      colors: ['Roxo', 'Azul', 'Preto'],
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
          <p className="text-sm text-gray-600 mb-1">Tamanhos disponíveis:</p>
          <div className="flex gap-1">
            {product.sizes.map((size) => (
              <span key={size} className="border border-gray-300 px-2 py-1 text-xs rounded">
                {size}
              </span>
            ))}
          </div>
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
        <h1 className="text-3xl font-bold mb-4">Camisetas Masculinas</h1>
        <p className="text-gray-600">
          Descubra nossa coleção de camisetas masculinas em algodão premium com estampas exclusivas.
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
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
                <option value="XGG">XGG</option>
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preço:
              </label>
              <select
                value={filterPrice}
                onChange={(e) => setFilterPrice(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Todos</option>
                <option value="0-40">Até R$ 40</option>
                <option value="40-50">R$ 40 - R$ 50</option>
                <option value="50-60">R$ 50 - R$ 60</option>
                <option value="60+">Acima de R$ 60</option>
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
    </div>
  );
};

export default MensShirts;

