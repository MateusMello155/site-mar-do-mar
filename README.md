
# Mar do Mar — Site de Reservas de Passeios de Barco

Este sistema é um site moderno para reservas de passeios de barco na região de Arraial do Cabo/RJ, desenvolvido em **React (Vite + TypeScript)** com estilização em **Tailwind CSS**.

## ✨ Sobre o sistema

O objetivo do site é apresentar informações detalhadas sobre os passeios de barco oferecidos, destinos, pacotes, fotos e avaliações de clientes, além de facilitar o contato e a reserva dos passeios via WhatsApp. O conteúdo é totalmente gerenciado por módulos TypeScript, permitindo fácil atualização dos dados.

### Funcionalidades principais
- Exibição de pacotes e detalhes dos passeios de barco
- Galeria de fotos das praias e embarcações
- Avaliações de clientes
- Botão de contato rápido via WhatsApp
- Layout responsivo e otimizado para dispositivos móveis

---


## 🚀 Estrutura do projeto

```text
/
├── public/                  # assets públicos (imagens etc.)
├── src/
│   ├── components/          # componentes React (.tsx)
│   ├── pages/               # páginas React (ex: Home.tsx)
│   ├── data/                # dados TypeScript reutilizáveis
│   └── main.tsx
└── package.json
```


## 🧞 Comandos

| Command           | Action                                      |
| :---------------- | :-------------------------------------------|
| `npm install`     | Instala dependências                         |
| `npm run dev`     | Inicia servidor de desenvolvimento (Vite)    |
| `npm run build`   | Gera build de produção em `./dist/`         |
| `npm run preview` | Pré-visualiza o build localmente             |
| `npm run type-check` | Checa tipos TypeScript (tsc --noEmit)    |

## Notas Rápidas
- Arquivos de imagem e assets públicos ficam em `public/`.
- Componentes estão em `src/components` como `.tsx`.
- Dados (tipos/constantes) em `src/data/*.ts`.

---


## Avaliações (modo estático)

Atualmente o site exibe avaliações estáticas (mock) locais em `src/components/CustomerReviews.tsx`. Caso deseje integração com avaliações reais do Google, é possível implementar mediante configuração de API.

---
