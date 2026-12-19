В редакторе VS Code Markdown будет отображаться с заголовками, форматированием и подсветкой кода.

## 2. Что можно делать в Markdown?

Вот основные возможности:

    **Заголовки (Headings)**

    # Heading 1

    ## Heading 2

    ### Heading 3
    <text color="secondary" size="xs">Используются для структурирования документа.</text>


    **Форматирование текста**

    **Bold text**

    *Italic text*

    ~~Strikethrough~~

    `inline code`



    **Списки**

    - React
    - Next.js
    - Node.js

    1. Install dependencies
    2. Configure project
    3. Start development



    **Блоки кода**

    ```bash
    npm install
    npm run dev
    ```

    ```javascript
    const name = "React";
    console.log(name);
    ```



    **Чек-листы**

    - [x] Install dependencies
    - [x] Configure ESLint
    - [ ] Configure database
    - [ ] Deploy project



    **Ссылки и изображения**

    ```md
    [React Documentation](https://react.dev)

    ![Description](image.png)
    ```


    **Цитаты и таблицы**

    > Important: Check your environment variables.

    | Package | Purpose |
    |---|---|
    | React | UI |
    | Axios | HTTP requests |
    | Zod | Validation |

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
