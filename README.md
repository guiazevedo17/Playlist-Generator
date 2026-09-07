# 🎵 Playlist Generator — Front-End

<p align="center"><b>Português</b> · <a href="README.en.md">English</a></p>

## 📸 Preview

### Telas

| Boas-vindas | Conversa sobre o humor |
|:--:|:--:|
| ![Card de boas-vindas sobre a tela inicial](docs/screenshots/01-welcome.png) | ![Chat interpretando o humor do usuário](docs/screenshots/02-chat-humor.png) |
| Card de entrada com login, cadastro ou uso como convidado. | A IA interpreta o humor descrito e explica as escolhas musicais. |

| Playlist gerada | Histórico na Sidebar |
|:--:|:--:|
| ![Card da playlist gerada com botão de exportar](docs/screenshots/03-playlist-gerada.png) | ![Sidebar com o histórico de playlists](docs/screenshots/04-sidebar-historico.png) |
| A lista numerada vira um card com ação de exportar para o Spotify. | Playlists anteriores ficam acessíveis pela Sidebar. |

### Animações

**Onda sonora da tela inicial** — SVG gerado por `requestAnimationFrame`, com interpolação suave entre alvos aleatórios.

![Onda sonora animada na tela inicial](docs/demos/01-onda-sonora.gif)

**Transição para o chat** — o campo de prompt é compartilhado entre os dois estados (`layoutId` do Framer Motion) e migra para o rodapé quando a conversa começa.

![Transição da tela inicial para o chat](docs/demos/02-transicao-chat.gif)

**Resposta em streaming** — a resposta é lida como `ReadableStream` e renderizada por chunks, conforme chega do backend.

![Resposta da IA sendo construída por chunks](docs/demos/03-streaming-chunks.gif)

**Exportação para o Spotify** — spinner durante a criação da playlist e revelação animada do link final.

![Exportação da playlist para o Spotify](docs/demos/04-export-spotify.gif)

**Sidebar** — abertura e fechamento com deslocamento coordenado do header e do conteúdo principal.

![Sidebar abrindo e fechando](docs/demos/05-sidebar.gif)

---

## 📌 Contextualização

Este repositório faz parte do projeto acadêmico **Playlist Generator**, desenvolvido como parte da disciplina de Projeto Integrador V do curso de Engenharia de Software da PUC Campinas.\
O objetivo da aplicação é **gerar playlists personalizadas com base no humor do usuário**, utilizando técnicas de Inteligência Artificial para análise e classificação emocional.

Este repositório **contempla exclusivamente a aplicação Front-End**, desenvolvida em **React.js** com foco em responsividade, experiência do usuário e integração com o backend via API REST.

---

## ⚙️ Especificações

A seguir, as versões recomendadas para execução do projeto localmente:

- **nvm**: `0.39.3`
- **node**: `22.14.0`
- **npm**: `10.9.2`

> Observação: recomendamos o uso do `nvm` para facilitar o gerenciamento de versões Node.js em diferentes ambientes.

---

## 🚀 Instalação e Execução

Siga os passos abaixo para clonar e rodar o projeto localmente:

### 1. Clone o repositório:

```bash
git clone https://guiazevedo@bitbucket.org/pi5puc/front-end.git
cd front-end
```

### 2. Instale o Node.js na versão correta (via nvm):

```bash
nvm install 22.14.0
nvm use 22.14.0
```

### 3. Instale as dependências do projeto:

```bash
npm install
```

### 4. Rode o projeto localmente:

```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

---

### 📁 Estrutura de Pastas

Abaixo estão descritas as principais pastas do projeto e suas respectivas finalidades, visando padronizar e facilitar a colaboração entre os membros da equipe:

| Pasta        | Finalidade                                                                 |
|--------------|----------------------------------------------------------------------------|
| `components/`| Componentes reutilizáveis de interface, como botões, cards e menus        |
| `pages/`     | Telas completas da aplicação, como Login, Quiz e Histórico                |
| `context/`   | Contextos React utilizados para gerenciamento de estado global            |
| `services/`  | Lógicas de comunicação com APIs e serviços externos                       |
| `routes/`    | Configurações e componentes de controle de rotas (públicas e privadas)     |
| `styles/`    | Arquivos de estilização global ou específica (Tailwind, CSS, etc)         |

> 💡 Algumas pastas podem estar inicialmente vazias e conter apenas um `.gitkeep` para garantir seu versionamento.


---

## 🌿 Padrão de Branches

Utilizamos um padrão de branches para organizar o fluxo de desenvolvimento de forma clara e colaborativa.

### 🔸 Principais branches

| Branch    | Descrição                                   |
| --------- | ------------------------------------------- |
| `main`    | Contém o código de produção (release final) |
| `develop` | Branch principal de desenvolvimento         |

### 🔹 Branches auxiliares

| Prefixo     | Uso                                                 |
| ----------- | --------------------------------------------------- |
| `feature/`  | Para novas funcionalidades                          |
| `fix/`      | Para correções de bugs                              |
| `hotfix/`   | Correções urgentes diretamente em produção (`main`) |
| `refactor/` | Refatorações sem impacto funcional                  |
| `docs/`     | Atualizações na documentação                        |
| `style/`    | Ajustes visuais (CSS, Tailwind, etc)                |

### Exemplos de nomes de branch

```bash
feature/login-page
fix/playlist-fetch-error
refactor/component-structure
style/homepage-header
docs/add-commit-guidelines
```

### 🔄 Fluxo sugerido

1. Crie sua branch a partir de `develop`
2. Realize os commits seguindo o padrão `Conventional Commits`
3. Ao finalizar, abra um Pull Request (PR) para `develop`
4. Após validação, o código será integrado à `develop`
5. A `main` só recebe código estável via merge de `develop`

---

## ✅ Padrão de Commits

Este projeto segue o padrão de [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) para manter o histórico organizado, legível e preparado para automações como geração de changelogs e versionamento semântico.

### Formato geral

```
<tipo>(escopo opcional): mensagem curta

[corpo opcional com mais detalhes]
```

### Tipos mais utilizados

| Tipo       | Descrição                                                    |
| ---------- | ------------------------------------------------------------ |
| `feat`     | Adição de uma nova funcionalidade                            |
| `fix`      | Correção de bug ou problema funcional                        |
| `docs`     | Alterações na documentação                                   |
| `style`    | Ajustes visuais e de formatação (sem mudanças de lógica)     |
| `refactor` | Refatoração de código sem alteração de funcionalidade        |
| `test`     | Adição ou alteração de testes                                |
| `chore`    | Tarefas técnicas e manutenções (ex: atualizações de configs) |
| `build`    | Mudanças relacionadas ao sistema de build ou dependências    |
| `ci`       | Alterações em pipelines de integração contínua               |

### Exemplos práticos

```bash
feat(auth): implement Google login with context
fix(api): correct endpoint used to fetch playlists
docs(readme): add commit guidelines and installation steps
style(button): adjust padding and font size in PlaylistButton
refactor(utils): extract playlist parser into helper function
```

---

# 📦 Organização de Fluxos (Flows)
Para controlar comportamentos específicos de UI que envolvem decisões, animações e transições — como o fluxo inicial de boas-vindas — utilizamos componentes especiais chamados **Flows**.

## 📂 Onde ficam?
Os fluxos são armazenados em:

```bash
src/flows/
```
\
**🎯 Exemplo: WelcomeFlowController**
Esse componente é responsável por:
- Controlar a exibição do WelcomeCard quando o usuário entra no app.
- Decidir se o usuário deve ir para login, cadastro ou seguir sem autenticação.
- Transicionar suavemente para a tela principal (Home) com animações e escurecimento do fundo (overlay).

## 💡 Por que isolar esse tipo de lógica?
| Vantagem	| Descrição |
| ------ |------|
| Responsabilidade única | Evita poluir telas principais com decisões de fluxo
| Reutilização e teste | O fluxo pode ser testado e reutilizado de forma independente |
| Estilos dedicados | Cada fluxo pode ter um CSS próprio para animações e overlays |
| Escalabilidade futura | Permite adicionar novos fluxos como onboarding, tutoriais, upgrades etc.| 
| Clareza arquitetural | Mantém a aplicação modular, organizada e mais fácil de dar manutenção |

> O WelcomeFlowController.css controla especificamente estilos como desfoque do fundo (overlay), transições do card, e responsividade do fluxo de entrada.

---

Seguindo esses padrões, mantemos um fluxo de desenvolvimento mais limpo, escalável e fácil de colaborar. ✨

---

## ⚖️ Direitos

Todos os direitos deste projeto estão reservados ao grupo de desenvolvimento responsável. Este projeto é de finalidade exclusivamente acadêmica, e não deve ser utilizado para fins comerciais sem autorização prévia.