# 💀 Skeleton Loading

Um projeto de demonstração de **Skeleton Loading** (carregamento com esqueleto) usando HTML, CSS e JavaScript puro. Este projeto mostra como implementar um efeito de carregamento elegante que melhora a experiência do usuário durante o carregamento de dados.

## 📋 Sobre o Projeto

Este projeto demonstra a técnica de **Skeleton Loading**, que é uma forma moderna de melhorar a percepção de desempenho de uma aplicação web. Em vez de mostrar uma tela em branco ou um spinner genérico, o skeleton loading exibe uma estrutura similar ao conteúdo final, criando uma experiência mais fluida e profissional.

  ## ✨ Demonstração / Deploy

- **Deploy (Netlify)**: https://skeleton-grid.netlify.app/

## 📸 Capturas     
<img width="1920" height="1032" alt="image" src="https://github.com/user-attachments/assets/89ac6abd-54d6-4689-93ef-8aea29d793b5" /> 
<img width="1920" height="1032" alt="image" src="https://github.com/user-attachments/assets/128c05d0-b046-425b-a618-03cea1962a3a" />
<img width="1920" height="1032" alt="image" src="https://github.com/user-attachments/assets/0b698026-cdf2-47ca-981c-b49e3ea04387" />
<img width="1460" height="895" alt="image" src="https://github.com/user-attachments/assets/e9542966-079c-41b3-87c6-442af134c2e7" />
<img width="1485" height="915" alt="image" src="https://github.com/user-attachments/assets/46359b59-2b49-4df4-814d-9fd73860ff5f" />
<img width="1697" height="892" alt="image" src="https://github.com/user-attachments/assets/c64ed0c6-fd98-4f5f-ac50-c4e415af4f68" />







## ✨ Funcionalidades

- 🎨 Interface moderna com tema escuro e gradientes
- 💀 Efeito de skeleton loading com animação shimmer
- ⚡ Transição suave entre estado de carregamento e conteúdo real
- 🎯 Cards de usuários com avatar e biografia
- 🔄 Botão de recarregamento para testar o efeito múltiplas vezes

## 🚀 Como Usar

1. **Clone ou baixe o projeto**
   ```bash
   git clone <url-do-repositorio>
   cd loading-skeleton
   ```

2. **Abra o arquivo `index.html` no navegador**
   - ⚠️ **Importante**: Como o projeto usa módulos ES6 (`import/export`), é necessário usar um servidor local para evitar erros de CORS
   - **Opção 1 - Live Server (Recomendado)**: 
     - Instale a extensão "Live Server" no VS Code/Cursor
     - Clique com o botão direito no arquivo `index.html` e selecione "Open with Live Server"
     - O projeto abrirá automaticamente no navegador padrão (geralmente na porta 5500, mas pode variar se a porta estiver em uso)
   - **Opção 2 - Via terminal**:
     ```bash
     # Com http-server
     npx http-server
     
     # Ou com serve
     npx serve
     ```

3. **Clique no botão "Recarregar"**
   - Observe o efeito de skeleton loading aparecer
   - Após 2 segundos, os cards reais serão exibidos

## 📁 Estrutura de Arquivos

```
loading-skeleton/
│
├── index.html      # Estrutura HTML da página
├── style.css       # Estilos e animações CSS
├── script.js       # Lógica JavaScript do carregamento
├── users.js        # Dados dos usuários (mock data)
└── README.md       # Documentação do projeto
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e animações
  - Flexbox para layout
  - Keyframes para animações
  - Gradientes e efeitos visuais
- **JavaScript (ES6+)** - Lógica de carregamento
  - Módulos ES6 (`import/export`)
  - Manipulação do DOM
  - Event listeners

## 🎨 Características Visuais

- **Tema Escuro**: Fundo `#121212` para melhor experiência visual
- **Gradientes**: Cores em tons de verde-água (`#29a19c`, `#218582`)
- **Animações**:
  - `shimmer`: Efeito de brilho deslizante no skeleton
  - `FadeIn`: Animação de entrada suave dos cards
- **Responsivo**: Layout adaptável com `max-width` e padding responsivo

## 📝 Como Funciona

1. **Estado Inicial**: A página exibe um botão "Recarregar"

2. **Ao Clicar no Botão**:
   - O botão muda para "Carregando..." e fica desabilitado
   - Cards de skeleton são renderizados no container
   - Cada skeleton simula a estrutura de um card real (avatar circular + conteúdo)

3. **Simulação de Carregamento**:
   - Um `setTimeout` de 2 segundos simula o tempo de carregamento
   - Durante esse tempo, a animação `shimmer` cria o efeito de brilho

4. **Exibição do Conteúdo**:
   - Após 2 segundos, os skeletons são substituídos pelos cards reais
   - Os cards exibem avatar, nome e biografia dos usuários
   - O botão volta ao estado normal

## 🔧 Personalização

### Alterar Tempo de Carregamento

No arquivo `script.js`, modifique o valor do `setTimeout`:

```javascript
setTimeout(() => {
    // ... código
}, 2000) // Altere este valor (em milissegundos)
```

### Adicionar Mais Usuários

Edite o arquivo `users.js` para adicionar mais usuários:

```javascript
export const users = [
  {
    id: 4,
    name: "Novo Usuário",
    avatar: "https://i.pravatar.cc/60?img=10",
    bio: "Sua biografia aqui",
  },
  // ... mais usuários
];
```

### Modificar Cores

No arquivo `style.css`, altere as cores do gradiente:

```css
background: linear-gradient(
  90deg,
  rgb(41, 161, 156) 20%,  /* Cor inicial */
  rgb(33, 133, 130) 100%  /* Cor final */
);
```

## 📚 Conceitos Demonstrados

- **Skeleton Loading**: Técnica de UX para melhorar percepção de performance
- **CSS Animations**: Uso de `@keyframes` e `animation`
- **JavaScript Modules**: Importação e exportação de módulos ES6
- **DOM Manipulation**: Criação dinâmica de elementos HTML
- **Event Handling**: Gerenciamento de eventos de clique

## 🎯 Casos de Uso

Este padrão é útil em:
- Listas de usuários/perfis
- Feed de notícias
- Galerias de imagens
- Dashboards com dados carregados dinamicamente
- Qualquer interface que carregue conteúdo assíncrono

## 📄 Licença

Este projeto é livre para uso educacional e pessoal.

## 👨‍💻 Autor

Projeto desenvolvido como demonstração de técnicas de UX/UI modernas.

---

**Dica**: Para uma experiência ainda melhor, conecte este projeto a uma API real e substitua o `setTimeout` por uma chamada `fetch()` ou `axios()`!


