import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Share2, Truck, Shield, RotateCcw, Plus, Minus } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Mock product data - in a real app, this would come from an API
  const product = {
    id: parseInt(id),
    name: 'Camiseta Masculina Estampa Urbana',
    price: 49.90,
    originalPrice: 59.90,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    rating: 4.8,
    reviews: 124,
    description: 'Camiseta masculina confeccionada em algodão 100% premium, com estampa urbana moderna e contemporânea. Ideal para o dia a dia, oferece máximo conforto e durabilidade. A estampa é aplicada com tecnologia de alta qualidade que não desbota nem racha.',
    features: [
      'Tecido 100% algodão premium',
      'Estampa de alta qualidade que não desbota',
      'Corte moderno e confortável',
      'Gola reforçada',
      'Costura dupla nas barras',
      'Pré-lavado (não encolhe)'
    ],
    sizes: [
      { size: 'P', chest: '92-96cm', available: true },
      { size: 'M', chest: '96-102cm', available: true },
      { size: 'G', chest: '102-108cm', available: true },
      { size: 'GG', chest: '108-116cm', available: true },
      { size: 'XGG', chest: '116-124cm', available: false }
    ],
    colors: [
      { name: 'Preto', hex: '#000000', available: true },
      { name: 'Branco', hex: '#FFFFFF', available: true },
      { name: 'Cinza', hex: '#808080', available: true }
    ],
    category: 'masculina',
    material: '100% Algodão',
    care: 'Lavar à máquina em água fria. Não usar alvejante. Secar à sombra.',
    isOnSale: true
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Camiseta Masculina Estampa Geométrica',
      price: 54.90,
      image: '/api/placeholder/300/300',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Camiseta Masculina Estampa Vintage',
      price: 44.90,
      image: '/api/placeholder/300/300',
      rating: 4.9
    },
    {
      id: 4,
      name: 'Camiseta Masculina Estampa Tropical',
      price: 52.90,
      image: '/api/placeholder/300/300',
      rating: 4.6
    }
  ];

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li>/</li>
          <li>
            <Link 
              to={product.category === 'masculina' ? '/camisetas-masculinas' : '/camisetas-infantis'} 
              className="hover:text-primary"
            >
              {product.category === 'masculina' ? 'Camisetas Masculinas' : 'Camisetas Infantis'}
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-lg"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  activeImageIndex === index ? 'border-primary' : 'border-gray-200'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-600">({product.reviews} avaliações)</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-primary">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">
                  R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
              {product.isOnSale && (
                <span className="bg-red-500 text-white px-3 py-1 text-sm font-semibold rounded">
                  OFERTA
                </span>
              )}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Tamanho:</h3>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((sizeOption) => (
                <button
                  key={sizeOption.size}
                  onClick={() => sizeOption.available && setSelectedSize(sizeOption.size)}
                  disabled={!sizeOption.available}
                  className={`p-3 border rounded-lg text-center ${
                    selectedSize === sizeOption.size
                      ? 'border-primary bg-primary text-white'
                      : sizeOption.available
                      ? 'border-gray-300 hover:border-primary'
                      : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div className="font-semibold">{sizeOption.size}</div>
                  <div className="text-xs">{sizeOption.chest}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Cor:</h3>
            <div className="flex gap-3">
              {product.colors.map((colorOption) => (
                <button
                  key={colorOption.name}
                  onClick={() => colorOption.available && setSelectedColor(colorOption.name)}
                  disabled={!colorOption.available}
                  className={`w-12 h-12 rounded-full border-4 ${
                    selectedColor === colorOption.name
                      ? 'border-primary'
                      : 'border-gray-300'
                  } ${!colorOption.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                  style={{ backgroundColor: colorOption.hex }}
                  title={colorOption.name}
                />
              ))}
            </div>
            {selectedColor && (
              <p className="text-sm text-gray-600 mt-2">Cor selecionada: {selectedColor}</p>
            )}
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Quantidade:</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mb-8">
            <button
              disabled={!selectedSize || !selectedColor}
              className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-lg font-semibold text-lg transition-colors mb-4"
            >
              Adicionar ao Carrinho
            </button>
            <div className="flex gap-3">
              <button className="flex-1 border border-gray-300 hover:bg-gray-50 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Heart className="h-5 w-5" />
                Favoritar
              </button>
              <button className="flex-1 border border-gray-300 hover:bg-gray-50 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Share2 className="h-5 w-5" />
                Compartilhar
              </button>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Truck className="h-6 w-6 text-primary" />
              <div>
                <div className="font-semibold text-sm">Frete Grátis</div>
                <div className="text-xs text-gray-600">Acima de R$ 99</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <RotateCcw className="h-6 w-6 text-primary" />
              <div>
                <div className="font-semibold text-sm">Troca Fácil</div>
                <div className="text-xs text-gray-600">30 dias</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Shield className="h-6 w-6 text-primary" />
              <div>
                <div className="font-semibold text-sm">Compra Segura</div>
                <div className="text-xs text-gray-600">SSL Certificado</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button className="border-b-2 border-primary text-primary py-4 px-1 font-semibold">
              Descrição
            </button>
            <button className="border-b-2 border-transparent text-gray-500 hover:text-gray-700 py-4 px-1 font-semibold">
              Características
            </button>
            <button className="border-b-2 border-transparent text-gray-500 hover:text-gray-700 py-4 px-1 font-semibold">
              Cuidados
            </button>
            <button className="border-b-2 border-transparent text-gray-500 hover:text-gray-700 py-4 px-1 font-semibold">
              Avaliações
            </button>
          </nav>
        </div>
        <div className="py-8">
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
            <h4 className="text-lg font-semibold mt-6 mb-4">Características:</h4>
            <ul className="list-disc list-inside space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="text-gray-700">{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-8">Produtos Relacionados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-200">
                <img
                  src={relatedProduct.image}
                  alt={relatedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2">{relatedProduct.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(relatedProduct.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">({relatedProduct.rating})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">
                    R$ {relatedProduct.price.toFixed(2).replace('.', ',')}
                  </span>
                  <Link
                    to={`/produto/${relatedProduct.id}`}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Ver Produto
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

