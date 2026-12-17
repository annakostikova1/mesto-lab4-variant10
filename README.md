# Mesto

Учебное приложение для публикации фотографий. Первый вариант дополнительного задания — информация о карточке, её владельце, дате создания и лайках.

## Начало работы

Требуется Node.js 22.12 или новее. Установите зависимости командой:

```sh
npm ci
```

Идентификатор группы — `apf-cohort-203`. Личный учебный API-токен указывается в поле `authorization` в файле `src/scripts/components/api.js`.

```sh
npm run dev
npm run build
npm run preview
```

Для публикации используется приватный репозиторий исходного кода `annakostikova1/mesto-ad` и публичный репозиторий со сборкой `annakostikova1/mesto-production`. Workflow GitHub Actions запускается на ветке main. Настройте секреты `PUBLIC_PAGES_REPO` и `PUBLIC_PAGES_TOKEN`. Токен публикации должен иметь право записи в публичный репозиторий.

Для ручной публикации после сборки задайте переменные окружения `PUBLIC_PAGES_REPO` и `PUBLIC_PAGES_TOKEN`, затем выполните:

```sh
npm run deploy
```

API-токен учебного сервера используется браузером и доступен в клиентской сборке. GitHub PAT не включается в клиентский код.

## Сайт

https://annakostikova1.github.io/mesto-production/
