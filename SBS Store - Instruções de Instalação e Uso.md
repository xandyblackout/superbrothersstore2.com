# SBS Store - Instruções de Instalação e Uso

## 📦 Arquivos Entregues

Você recebeu dois arquivos:

1. **sbs-store-build.zip** - Arquivos prontos para produção (recomendado para hospedagem)
2. **sbs-store-website.zip** - Projeto completo com código fonte

## 🚀 Opção 1: Hospedagem Simples (Recomendado)

### Para hospedar em qualquer servidor web:

1. **Extraia o arquivo `sbs-store-build.zip`**
2. **Faça upload da pasta `dist` para seu servidor web**
3. **Configure seu domínio para apontar para a pasta `dist`**

### Serviços de hospedagem recomendados:
- **Netlify** (gratuito) - Arraste e solte a pasta `dist`
- **Vercel** (gratuito) - Upload direto da pasta `dist`
- **GitHub Pages** (gratuito) - Faça upload dos arquivos
- **Hostinger, GoDaddy, etc.** - Upload via FTP/cPanel

## 🛠️ Opção 2: Desenvolvimento Local

### Se você quiser modificar o site:

1. **Extraia o arquivo `sbs-store-website.zip`**
2. **Instale o Node.js** (versão 18 ou superior)
3. **Abra o terminal na pasta do projeto**
4. **Execute os comandos:**

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Gerar nova versão de produção
npm run build
```

## 📁 Estrutura dos Arquivos

### Pasta `dist` (Produção):
```
dist/
├── index.html          # Página principal
├── assets/             # Imagens, CSS e JavaScript
│   ├── *.css          # Estilos do site
│   ├── *.js           # Funcionalidades
│   └── *.jpg/png      # Imagens dos produtos
└── vite.svg           # Ícone padrão
```

### Projeto Completo:
```
sbs-store/
├── src/                # Código fonte
│   ├── components/     # Componentes React
│   ├── assets/         # Imagens originais
│   └── App.jsx         # Aplicação principal
├── dist/               # Arquivos de produção
├── package.json        # Dependências do projeto
└── vite.config.js      # Configurações
```

## 🎨 Personalização

### Para alterar cores, textos ou imagens:

1. **Use o projeto completo** (`sbs-store-website.zip`)
2. **Edite os arquivos em `src/components/`**
3. **Substitua imagens em `src/assets/`**
4. **Execute `npm run build` para gerar nova versão**

### Principais arquivos para editar:
- `src/components/Home.jsx` - Página inicial
- `src/components/MensShirts.jsx` - Camisetas masculinas
- `src/components/KidsShirts.jsx` - Camisetas infantis
- `src/components/About.jsx` - Página sobre
- `src/components/Contact.jsx` - Página de contato
- `src/App.css` - Cores e estilos

## 🌐 Domínio e SSL

### Para usar seu próprio domínio:

1. **Configure o DNS** do seu domínio para apontar para o servidor
2. **Ative SSL/HTTPS** (a maioria dos serviços oferece gratuitamente)
3. **Teste todas as páginas** após a configuração

## 📱 Recursos do Site

### ✅ Funcionalidades Incluídas:
- Design responsivo (mobile e desktop)
- Navegação entre páginas
- Filtros de produtos
- Seleção de tamanho e cor
- Formulário de contato
- Páginas de categoria
- Detalhes de produtos

### 🔧 Funcionalidades que podem ser adicionadas:
- Carrinho de compras funcional
- Sistema de pagamento
- Cadastro de usuários
- Painel administrativo
- Integração com WhatsApp
- Sistema de estoque

## 📞 Suporte

Se precisar de ajuda com:
- Hospedagem do site
- Personalizações
- Novas funcionalidades
- Integração com sistemas de pagamento

Entre em contato para suporte adicional.

## 🎯 Próximos Passos Recomendados

1. **Hospede o site** usando a pasta `dist`
2. **Teste em diferentes dispositivos**
3. **Configure Google Analytics** (opcional)
4. **Adicione suas informações reais** de contato
5. **Substitua produtos por seus produtos reais**
6. **Configure sistema de pagamento** (se necessário)

---

**Parabéns! Seu site da SBS Store está pronto para uso! 🎉**

