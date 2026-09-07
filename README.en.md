# 🎵 Playlist Generator — Front-End

<p align="center"><a href="README.md">Português</a> · <b>English</b></p>

## 📸 Preview

### Screens

| Welcome | Mood conversation |
|:--:|:--:|
| ![Welcome card over the home screen](docs/screenshots/01-welcome.png) | ![Chat interpreting the user's mood](docs/screenshots/02-chat-humor.png) |
| Entry card with sign in, sign up or guest usage. | The AI interprets the described mood and explains its musical choices. |

| Generated playlist | History in the Sidebar |
|:--:|:--:|
| ![Generated playlist card with the export button](docs/screenshots/03-playlist-gerada.png) | ![Sidebar with the playlist history](docs/screenshots/04-sidebar-historico.png) |
| The numbered list becomes a card with an export-to-Spotify action. | Previous playlists remain accessible through the Sidebar. |

### Animations

**Home screen sound wave** — SVG generated with `requestAnimationFrame`, smoothly interpolating between random targets.

![Animated sound wave on the home screen](docs/demos/01-onda-sonora.gif)

**Transition into the chat** — the prompt field is shared between both states (Framer Motion's `layoutId`) and moves to the footer once the conversation starts.

![Transition from the home screen into the chat](docs/demos/02-transicao-chat.gif)

**Streaming response** — the response is read as a `ReadableStream` and rendered chunk by chunk, as it arrives from the backend.

![AI response being built chunk by chunk](docs/demos/03-streaming-chunks.gif)

**Export to Spotify** — spinner while the playlist is created, followed by an animated reveal of the final link.

![Exporting the playlist to Spotify](docs/demos/04-export-spotify.gif)

**Sidebar** — opening and closing with a coordinated shift of the header and the main content.

![Sidebar opening and closing](docs/demos/05-sidebar.gif)

---

## 📌 Context

This repository is part of the **Playlist Generator** academic project, developed as part of the Integrative Project V course of the Software Engineering program at PUC Campinas.\
The goal of the application is to **generate personalized playlists based on the user's mood**, using Artificial Intelligence techniques for emotional analysis and classification.

This repository **covers exclusively the Front-End application**, developed in **React.js** with a focus on responsiveness, user experience and integration with the backend through a REST API.

---

## ⚙️ Specifications

Below are the recommended versions for running the project locally:

- **nvm**: `0.39.3`
- **node**: `22.14.0`
- **npm**: `10.9.2`

> Note: we recommend using `nvm` to make it easier to manage Node.js versions across different environments.

---

## 🚀 Installation and Execution

Follow the steps below to clone and run the project locally:

### 1. Clone the repository:

```bash
git clone https://guiazevedo@bitbucket.org/pi5puc/front-end.git
cd front-end
```

### 2. Install the correct Node.js version (via nvm):

```bash
nvm install 22.14.0
nvm use 22.14.0
```

### 3. Install the project dependencies:

```bash
npm install
```

### 4. Run the project locally:

```bash
npm run dev
```

The application will be available at: `http://localhost:5173`

---

### 📁 Folder Structure

Below are the main folders of the project and their respective purposes, aimed at standardizing and easing collaboration between team members:

| Folder       | Purpose                                                                    |
|--------------|----------------------------------------------------------------------------|
| `components/`| Reusable interface components, such as buttons, cards and menus            |
| `pages/`     | Complete application screens, such as Login, Quiz and History              |
| `context/`   | React contexts used for global state management                           |
| `services/`  | Communication logic with APIs and external services                       |
| `routes/`    | Route control configurations and components (public and private)           |
| `styles/`    | Global or specific styling files (Tailwind, CSS, etc)                     |

> 💡 Some folders may be initially empty and contain only a `.gitkeep` to make sure they are versioned.


---

## 🌿 Branch Convention

We use a branch convention to organize the development flow in a clear and collaborative way.

### 🔸 Main branches

| Branch    | Description                                 |
| --------- | ------------------------------------------- |
| `main`    | Contains the production code (final release) |
| `develop` | Main development branch                     |

### 🔹 Auxiliary branches

| Prefix      | Usage                                               |
| ----------- | --------------------------------------------------- |
| `feature/`  | For new features                                    |
| `fix/`      | For bug fixes                                       |
| `hotfix/`   | Urgent fixes directly in production (`main`)        |
| `refactor/` | Refactors with no functional impact                 |
| `docs/`     | Documentation updates                               |
| `style/`    | Visual adjustments (CSS, Tailwind, etc)             |

### Branch name examples

```bash
feature/login-page
fix/playlist-fetch-error
refactor/component-structure
style/homepage-header
docs/add-commit-guidelines
```

### 🔄 Suggested flow

1. Create your branch from `develop`
2. Commit following the `Conventional Commits` convention
3. When finished, open a Pull Request (PR) to `develop`
4. After validation, the code is integrated into `develop`
5. `main` only receives stable code through a merge from `develop`

---

## ✅ Commit Convention

This project follows the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) convention to keep the history organized, readable and ready for automations such as changelog generation and semantic versioning.

### General format

```
<type>(optional scope): short message

[optional body with more details]
```

### Most used types

| Type       | Description                                                  |
| ---------- | ------------------------------------------------------------ |
| `feat`     | Addition of a new feature                                    |
| `fix`      | Bug or functional problem fix                                |
| `docs`     | Documentation changes                                        |
| `style`    | Visual and formatting adjustments (no logic changes)         |
| `refactor` | Code refactoring without changing functionality              |
| `test`     | Addition or change of tests                                  |
| `chore`    | Technical tasks and maintenance (e.g. config updates)        |
| `build`    | Changes related to the build system or dependencies          |
| `ci`       | Changes to continuous integration pipelines                  |

### Practical examples

```bash
feat(auth): implement Google login with context
fix(api): correct endpoint used to fetch playlists
docs(readme): add commit guidelines and installation steps
style(button): adjust padding and font size in PlaylistButton
refactor(utils): extract playlist parser into helper function
```

---

# 📦 Flow Organization (Flows)
To control specific UI behaviors that involve decisions, animations and transitions — such as the initial welcome flow — we use special components called **Flows**.

## 📂 Where do they live?
Flows are stored in:

```bash
src/flows/
```
\
**🎯 Example: WelcomeFlowController**
This component is responsible for:
- Controlling the display of the WelcomeCard when the user enters the app.
- Deciding whether the user should go to login, sign up or continue without authentication.
- Transitioning smoothly to the main screen (Home) with animations and background dimming (overlay).

## 💡 Why isolate this kind of logic?
| Advantage	| Description |
| ------ |------|
| Single responsibility | Prevents polluting the main screens with flow decisions
| Reuse and testing | The flow can be tested and reused independently |
| Dedicated styles | Each flow can have its own CSS for animations and overlays |
| Future scalability | Allows adding new flows such as onboarding, tutorials, upgrades, etc.| 
| Architectural clarity | Keeps the application modular, organized and easier to maintain |

> WelcomeFlowController.css specifically controls styles such as background blur (overlay), card transitions, and the responsiveness of the entry flow.

---

By following these conventions, we keep a development flow that is cleaner, more scalable and easier to collaborate on. ✨

---

## ⚖️ Rights

All rights to this project are reserved to the development group responsible for it. This project is for academic purposes only, and must not be used for commercial purposes without prior authorization.
