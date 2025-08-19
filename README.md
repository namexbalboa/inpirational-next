# Wadada Run Club - Landing Page Estática

## 📋 Visão Geral

O **Wadada Run Club** é uma landing page estática moderna e inspiracional desenvolvida em Next.js 15 que celebra a cultura de corrida jamaicana e conecta corredores de todo o mundo. O projeto apresenta uma interface elegante com animações fluidas e componentes interativos.

## 🚀 Tecnologias Utilizadas

### Frontend
- **Next.js 15.2.4** - Framework React com App Router e exportação estática
- **React 19** - Biblioteca de interface de usuário
- **TypeScript 5** - Tipagem estática
- **Tailwind CSS 3.4.17** - Framework de CSS utilitário
- **Framer Motion** - Biblioteca de animações
- **Radix UI** - Componentes acessíveis e customizáveis

### Componentes e UI
- **Shadcn/ui** - Sistema de design baseado em Radix UI
- **Lucide React** - Ícones SVG
- **Class Variance Authority** - Gerenciamento de variantes de CSS
- **Tailwind Merge** - Utilitário para merge de classes Tailwind

### Funcionalidades Especiais
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de esquemas
- **React Markdown** - Renderização de Markdown
- **Sonner** - Sistema de notificações toast
- **Next Themes** - Suporte a temas

## 🏗️ Estrutura do Projeto

```
inpirational-next/
├── app/                    # App Router do Next.js 15
│   ├── api/               # API Routes

│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout raiz
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── ui/               # Componentes de UI (Shadcn)

│   ├── cta-section.tsx   # Seção de call-to-action
│   ├── footer.tsx        # Rodapé
│   └── testimonials-section.tsx
├── hooks/                # Custom hooks
├── lib/                  # Utilitários e configurações
├── public/               # Arquivos estáticos
│   └── images/          # Imagens do projeto
└── styles/              # Estilos adicionais
```

## 🎨 Características do Design

### Seções Principais
1. **Hero Section** - Carrossel de imagens com navegação
2. **Mission Statement** - Declaração da missão do clube
3. **Timeline** - História e jornada do clube
4. **Testimonials** - Depoimentos de membros
5. **CTA Section** - Chamada para ação


### Componentes Especiais
- **LiquidButton** - Botões com efeito líquido
- **TextGradientScroll** - Texto com gradiente animado
- **SmoothScrollHero** - Hero com scroll suave
- **StaggerTestimonials** - Depoimentos com animação escalonada
- **Timeline** - Linha do tempo interativa

## 🛠️ Configuração e Instalação

### Pré-requisitos
- Node.js 18+ (recomendado: 20.x)
- pnpm (gerenciador de pacotes)

### Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd inpirational-next
```

2. **Configure a versão do Node.js**
```bash
nvm use 20
```

3. **Configure o registry do npm (se necessário)**
```bash
npm config set registry https://registry.npmjs.org/
```

4. **Instale o pnpm globalmente**
```bash
npm install -g pnpm
```

5. **Instale as dependências**
```bash
pnpm install
```

6. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` e configure:
```env
N8N_WEBHOOK_URL=sua_url_do_webhook_n8n
```

## 🚀 Executando o Projeto

### Modo Desenvolvimento
```bash
pnpm dev
```
O projeto estará disponível em: `http://localhost:3000`

### Build de Produção
```bash
pnpm build
pnpm start
```

### Linting
```bash
pnpm lint
```



## 📱 Responsividade

O projeto é totalmente responsivo e otimizado para:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Funcionalidades

- ✅ Design responsivo e moderno
- ✅ Animações fluidas com Framer Motion
- ✅ Carrossel de imagens interativo
- ✅ Timeline animada
- ✅ Sistema de depoimentos

- ✅ Navegação suave entre seções
- ✅ Componentes acessíveis (Radix UI)
- ✅ Otimização de imagens
- ✅ SEO otimizado

## 🔧 Configurações Técnicas

### Next.js Config
- ESLint ignorado durante builds
- TypeScript com verificação de erros desabilitada
- Imagens não otimizadas (para compatibilidade)

### TypeScript Config
- Target ES6
- Strict mode habilitado
- Path mapping configurado (`@/*`)
- Suporte completo ao JSX

### Tailwind Config
- Design system customizado
- Variáveis CSS para cores
- Animações personalizadas
- Plugin de animações incluído

## 📦 Scripts Disponíveis

```json
{
  "dev": "next dev",           // Servidor de desenvolvimento
  "build": "next build",       // Build de produção
  "build:static": "next build", // Build para exportação estática
  "start": "next start",       // Servidor de produção
  "lint": "next lint"          // Verificação de código
}
```

## 🌟 Destaques do Código

### Componentes Reutilizáveis
- Sistema de design consistente
- Props tipadas com TypeScript
- Componentes compostos
- Hooks customizados

### Performance
- Lazy loading de componentes
- Otimização de imagens
- Code splitting automático
- Caching inteligente

### Acessibilidade
- Componentes Radix UI
- Navegação por teclado
- ARIA labels apropriados
- Contraste de cores adequado

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Conecte seu repositório ao Vercel
# Configure output: 'export' no next.config.mjs
# Deploy automático a cada push
```

### Netlify
```bash
# Build command: pnpm build
# Publish directory: out
```

### GitHub Pages
```bash
# Build command: pnpm build
# Deploy da pasta 'out' gerada
```

### Hospedagem Estática
```bash
# Execute: pnpm build
# Faça upload da pasta 'out' para qualquer servidor web
```

## 📄 Licença

Este projeto está sob a licença especificada no arquivo `LICENSE`.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte e dúvidas, entre em contato através dos canais oficiais do Wadada Run Club.

---

**Desenvolvido com ❤️ para a comunidade de corredores do Wadada Run Club**