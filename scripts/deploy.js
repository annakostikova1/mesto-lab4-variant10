import { publish } from 'gh-pages';

const { PUBLIC_PAGES_REPO, PUBLIC_PAGES_TOKEN, PUBLIC_PAGES_BRANCH = 'main' } = process.env;

if (!PUBLIC_PAGES_REPO || !PUBLIC_PAGES_TOKEN) {
  throw new Error('Для публикации задайте PUBLIC_PAGES_REPO и PUBLIC_PAGES_TOKEN.');
}

const repo = new URL(`https://github.com/${PUBLIC_PAGES_REPO}.git`);
repo.username = 'x-access-token';
repo.password = PUBLIC_PAGES_TOKEN;

publish('dist', {
  repo: repo.href,
  branch: PUBLIC_PAGES_BRANCH,
  dotfiles: true,
}, (error) => {
  if (error) {
    console.error('Ошибка публикации. Проверьте настройки доступа.');
    process.exitCode = 1;
  }
});
