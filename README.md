# LEVEL UP 🚀 MERN

_From Frontend to Full-Stack_

A learning journey into full-stack development. Building, exploring and leveling up with every step.

## Tech Stack

- React
- Node.js
- Express.js
- MongoDB

## 🚀 Live Demo

**Live Demo**: [Web invitation URL](https://my-love-seven-delta.vercel.app/)

Repository: [GitHub repository URL](https://github.com/DaddySammyLabs/level-up)

## 📸 Preview

![Invitation Welcome](src/assets/images/my_love_invitation.png)

![Mobile Invitation Website](src/assets/images/my_love_inv_mobile.png)
![Mobile Invitation Website](src/assets/images/my_love_mobile_dresscode.png)
![Mobile Invitation Website](src/assets/images/my_love_photos.png)

## 📱 Mobile App

The project also includes a dedicated mobile version of the sneaker store.

The mobile app adapts the main shopping experience for mobile devices and provides users with convenient access to the catalog, favorites, shopping cart, orders, and other core features.

The mobile version was created to practice building a consistent user experience across different platforms while keeping the application architecture and business logic reusable.

---

## 🛠️ Tech Stack

### ⚛️ Core

- **React**
- **JavaScript (ES6+)**
- **Vite**
- **React Router**

### 🎨 Styling

- **Tailwind CSS**
- **CSS Modules**
- **Global CSS**

### 🧠 State & Logic

- **React Hooks**
- **Context API**
- **Custom Hooks**

### 📦 Libraries

- **@formkit/auto-animate**
- **lucide-react**
- **Reveal**

---

## 🧠 Architecture

```

level-up/       ← Git repository
│
├── frontend/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md



src/
├── components/
│   ├── Navigation/
│   ├── LanguageSwitcher/
│   ├── Hero/
│   ├── Invitation/
│   ├── Timer/
│   ├── Location/
│   │   ├── Location.jsx
│   │   └── Location.module.css
│   │
│   └── Program/
│   │   ├── Program.jsx
│   │   └── Program.module.css
│   │
│   ├── Photos/
│   │   ├── Photos.jsx
│   │   └── Photos.module.css
│   │
│   ├── DressCode/
│   │   ├── DressCode.jsx
│   │   └── DressCode.module.css
│   │
│   └── RSVP/
│   │   ├── RSVP.jsx
│   │   └── RSVP.module.css
│   │
│   ├── Footer/
│   └── ComponentTitle/
│
├── hooks/
│   ├── useLanguage.js
│   ├── useLightbox.js
│   ├── useNavigation.js
│   ├── useCountdown.js
│   ├── useScrollAnimation.js
│   ├── useMusic.js
│   └── useRSVP.js
│
├── services/
│   └── api.js
│
├── context/
│   └── LanguageContext.jsx
│
├── locales/
│   ├── texts.js
│   ├── enTexts.js
│   ├── ruTexts.js
│   ├── uzTexts.js
│   └── krTexts.js
│
├── pages/
│   ├── Home.jsx
│   └── Home.module.css
│
├── App.jsx
├── main.jsx
└── index.css



```

## 🌐 Multilingual Support

The application supports multiple languages.

Text content is stored separately in:

src/constants/texts.js

Language-related functionality is located in the providers directory.

This approach keeps text content separated from UI components and makes adding additional languages easier.

## 🧭 Routing

The application uses React Router for client-side navigation.

### 💻 Installation

Clone the repository:

git clone https://github.com/DaddySammyLabs/invitation-my-love.git

Navigate to the project:

`cd invitation-wedding`

Install dependencies:

`npm install`

Start the development server:

`npm run dev`

Build the project for production:

`npm run build`

## React Compiler

## Expanding the ESLint configuration

В редакторе VS Code Markdown будет отображаться с заголовками, форматированием и подсветкой кода.

## 2. Что можно делать в Markdown?

Вот основные возможности:

<box border radius="lg" gap={3} padding={3}>
  <box gap={1}>
    **Заголовки (Headings)**

    # Heading 1

    ## Heading 2

    ### Heading 3
    <text color="secondary" size="xs">Используются для структурирования документа.</text>

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Форматирование текста**

    **Bold text**

    *Italic text*

    ~~Strikethrough~~

    `inline code`

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Списки**

    - React
    - Next.js
    - Node.js

    1. Install dependencies
    2. Configure project
    3. Start development

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Блоки кода**

    ```bash
    npm install
    npm run dev
    ```

    ```javascript
    const name = "React";
    console.log(name);
    ```

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Чек-листы**

    - [x] Install dependencies
    - [x] Configure ESLint
    - [ ] Configure database
    - [ ] Deploy project

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Ссылки и изображения**

    ```md
    [React Documentation](https://react.dev)

    ![Description](image.png)
    ```

  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **Цитаты и таблицы**

    > Important: Check your environment variables.

    | Package | Purpose |
    |---|---|
    | React | UI |
    | Axios | HTTP requests |
    | Zod | Validation |

  </box>
</box>

## 3. Можно ли использовать `guide.project-name.md`?

Да! Это совершенно нормальная практика.

Например, структура твоего образовательного проекта может выглядеть так:

```text
my-next-project/
│
├── app/
├── components/
├── public/
│
├── README.md
│
├── docs/
│   ├── guide.setup.md
│   ├── guide.dependencies.md
│   ├── guide.database.md
│   ├── guide.authentication.md
│   └── guide.deployment.md
│
├── package.json
└── next.config.js
```
