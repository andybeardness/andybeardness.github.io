import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    sveltekit({
      // Каждая страница собирается заранее в свой index.html: GitHub Pages отдаёт готовые файлы, сервера нет
      adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
      // Kit кладёт CSP мета-тегом и пропускает свой inline-скрипт по хэшу. Шрифт и картинки – только свои
      csp: {
        mode: 'hash',
        directives: {
          'default-src': ['self'],
          'script-src': ['self'],
          'style-src': ['self', 'unsafe-inline'],
          'img-src': ['self', 'data:'],
          'font-src': ['self'],
          'object-src': ['none'],
          'base-uri': ['none'],
          'form-action': ['none'],
        },
      },
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
})
