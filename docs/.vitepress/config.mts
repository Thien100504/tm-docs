import { defineConfig } from 'vitepress'

// Served by the app's web container at https://tm.tiedevops.com/docs/
// (same origin as the app, so pages can call its public API).
export default defineConfig({
  base: '/docs/',
  title: 'TaskFlow',
  description: 'Hướng dẫn sử dụng TaskFlow — quản lý dự án có trợ lý AI',
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: '/docs/logo.svg', type: 'image/svg+xml' }]],

  vite: {
    server: {
      // local preview: the API runs beside the docs dev server
      proxy: { '/api': 'http://127.0.0.1:8000' },
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Tìm kiếm', buttonAriaLabel: 'Tìm kiếm' },
              modal: {
                noResultsText: 'Không có kết quả cho',
                resetButtonTitle: 'Xoá',
                footer: { selectText: 'chọn', navigateText: 'di chuyển', closeText: 'đóng' },
              },
            },
          },
        },
      },
    },
  },

  locales: {
    root: {
      label: 'Tiếng Việt',
      lang: 'vi',
      themeConfig: {
        nav: [
          { text: 'Bắt đầu', link: '/guide/getting-started' },
          { text: 'Telegram', link: '/guide/telegram' },
          { text: 'Vào ứng dụng', link: 'https://tm.tiedevops.com/', target: '_self' },
        ],
        sidebar: [
          {
            text: 'Hướng dẫn',
            items: [
              { text: 'Bắt đầu nhanh', link: '/guide/getting-started' },
              { text: 'Thông báo Telegram', link: '/guide/telegram' },
            ],
          },
        ],
        outline: { label: 'Trong trang này' },
        docFooter: { prev: 'Trang trước', next: 'Trang sau' },
        returnToTopLabel: 'Lên đầu trang',
        sidebarMenuLabel: 'Mục lục',
        darkModeSwitchLabel: 'Giao diện',
        langMenuLabel: 'Ngôn ngữ',
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      description: 'TaskFlow user guide — project management with an AI assistant',
      themeConfig: {
        nav: [
          { text: 'Get started', link: '/en/guide/getting-started' },
          { text: 'Telegram', link: '/en/guide/telegram' },
          { text: 'Open the app', link: 'https://tm.tiedevops.com/', target: '_self' },
        ],
        sidebar: [
          {
            text: 'Guide',
            items: [
              { text: 'Get started', link: '/en/guide/getting-started' },
              { text: 'Telegram notifications', link: '/en/guide/telegram' },
            ],
          },
        ],
      },
    },
  },
})
