import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, CreditCard } from 'lucide-react';
import mensShirt1 from '../assets/mens-shirt-1.jpg';
import mensShirt2 from '../assets/mens-shirt-2.jpg';
import mensShirt3 from '../assets/mens-shirt-3.png';
import kidsShirt1 from '../assets/kids-shirt-1.png';
import kidsShirt2 from '../assets/kids-shirt-2.png';
import kidsShirt3 from '../assets/kids-shirt-3.jpg';

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'Camiseta Masculina Estampa Urbana',
      price: 'R$ 49,90',
      image: mensShirt1,
      category: 'masculina',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Camiseta Infantil Super Herói',
      price: 'R$ 39,90',
      image: kidsShirt1,
      category: 'infantil',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Camiseta Masculina Estampa Geométrica',
      price: 'R$ 54,90',
      image: mensShirt2,
      category: 'masculina',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Camiseta Infantil Dinossauros',
      price: 'R$ 42,90',
      image: kidsShirt2,
      category: 'infantil',
      rating: 4.8
    }
  ];

  const benefits = [
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: 'Frete Grátis',
      description: 'Para compras acima de R$ 99'
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: 'Compra Segura',
      description: 'Seus dados protegidos'
    },
    {
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: 'Parcelamento',
      description: 'Em até 12x sem juros'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Estilo e Qualidade para Toda a Família
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Descubra nossa coleção de camisetas masculinas e infantis em algodão premium 
              com estampas exclusivas e design moderno.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/camisetas-masculinas"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                Camisetas Masculinas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/camisetas-infantis"
                className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                Camisetas Infantis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Produtos em Destaque</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Confira nossa seleção especial de camisetas com as melhores estampas e qualidade premium.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-200 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-sm font-semibold">
                    {product.category === 'masculina' ? 'Masculina' : 'Infantil'}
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
                    <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">{product.price}</span>
                    <Link
                      to={`/produto/${product.id}`}
                      className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Ver Produto
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/camisetas-masculinas"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              Ver Todos os Produtos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Por que escolher a SBS Store?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Somos especialistas em camisetas de qualidade premium. Nossos produtos são confeccionados 
              com algodão 100% e estampas que não desbotam, garantindo durabilidade e conforto para 
              homens e crianças.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
                <h3 className="font-semibold mb-2">Algodão Premium</h3>
                <p className="text-gray-600">Tecidos de alta qualidade para máximo conforto</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">5★</span>
                </div>
                <h3 className="font-semibold mb-2">Avaliação Máxima</h3>
                <p className="text-gray-600">Clientes satisfeitos com nossos produtos</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">24h</span>
                </div>
                <h3 className="font-semibold mb-2">Envio Rápido</h3>
                <p className="text-gray-600">Processamento em até 24 horas úteis</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

