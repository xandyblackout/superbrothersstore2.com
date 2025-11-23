import React from 'react';
import { Award, Users, Truck, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-6">Sobre a SBS Store</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Somos uma loja especializada em camisetas de qualidade premium para homens e crianças, 
          oferecendo estampas exclusivas e tecidos de algodão 100% que garantem conforto e durabilidade.
        </p>
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">Nossa História</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              A SBS Store nasceu da paixão por criar produtos de qualidade que combinam estilo, 
              conforto e durabilidade. Fundada com o objetivo de oferecer camisetas premium para 
              homens e crianças, nossa marca se destaca pela atenção aos detalhes e pelo 
              compromisso com a satisfação dos nossos clientes.
            </p>
            <p>
              Desde o início, nossa missão tem sido clara: desenvolver produtos que não apenas 
              atendam às expectativas, mas que superem as necessidades dos nossos clientes. 
              Trabalhamos com fornecedores selecionados e utilizamos apenas tecidos de algodão 
              100% premium em todas as nossas peças.
            </p>
            <p>
              Hoje, a SBS Store é reconhecida pela qualidade dos seus produtos e pelo atendimento 
              diferenciado. Continuamos crescendo e inovando, sempre mantendo nossos valores de 
              qualidade, confiabilidade e excelência no atendimento.
            </p>
          </div>
        </div>
        <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center">
          <img
            src="/api/placeholder/600/400"
            alt="SBS Store - Nossa História"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Nossos Valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Qualidade Premium</h3>
            <p className="text-gray-600">
              Utilizamos apenas tecidos de algodão 100% e processos de produção que garantem 
              a máxima qualidade em cada peça.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Foco no Cliente</h3>
            <p className="text-gray-600">
              Nosso compromisso é com a satisfação total dos nossos clientes, oferecendo 
              produtos e atendimento de excelência.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Entrega Rápida</h3>
            <p className="text-gray-600">
              Processamos e enviamos seus pedidos com agilidade, garantindo que você receba 
              seus produtos no menor tempo possível.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Paixão pelo que Fazemos</h3>
            <p className="text-gray-600">
              Cada produto é desenvolvido com carinho e atenção aos detalhes, refletindo 
              nossa paixão pela moda e qualidade.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 rounded-lg p-8 mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Nossa Missão</h2>
          <p className="text-lg text-gray-700 mb-8">
            Proporcionar experiências excepcionais através de camisetas de qualidade premium, 
            combinando design moderno, conforto superior e durabilidade incomparável para homens 
            e crianças que valorizam estilo e qualidade.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-primary">Visão</h3>
              <p className="text-gray-600">
                Ser a marca de referência em camisetas premium no Brasil, reconhecida pela 
                qualidade excepcional e inovação constante.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-primary">Missão</h3>
              <p className="text-gray-600">
                Oferecer produtos de alta qualidade que superem as expectativas dos nossos 
                clientes, mantendo sempre o compromisso com a excelência.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-primary">Valores</h3>
              <p className="text-gray-600">
                Qualidade, inovação, sustentabilidade, transparência e compromisso com a 
                satisfação total dos nossos clientes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center">
          <img
            src="/api/placeholder/600/400"
            alt="Qualidade SBS Store"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-6">Compromisso com a Qualidade</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Na SBS Store, a qualidade não é apenas uma promessa, é uma garantia. Cada camiseta 
              passa por rigorosos controles de qualidade antes de chegar até você.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span>Tecidos 100% algodão premium selecionados</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span>Estampas de alta qualidade que não desbotam</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span>Costuras reforçadas para maior durabilidade</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span>Pré-lavagem para evitar encolhimento</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                <span>Controle de qualidade em todas as etapas</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-primary text-white rounded-lg p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">5000+</div>
            <div className="text-primary-foreground/80">Clientes Satisfeitos</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-primary-foreground/80">Taxa de Satisfação</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">24h</div>
            <div className="text-primary-foreground/80">Processamento</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">100%</div>
            <div className="text-primary-foreground/80">Algodão Premium</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

