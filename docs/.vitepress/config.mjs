import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/ST-shujuku-rebuild/',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true,
  rewrites(id) {
    if (id.endsWith('.en.md')) {
      return `en/${id.replace(/\.en\.md$/, '.md')}`;
    }
    return id;
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'ST-shujuku-rebuild',
      description: 'SillyTavern 结构化记忆与表格数据库扩展',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '更新日志', link: '/CHANGELOG' },
          { text: 'GitHub', link: 'https://github.com/jiozhaoyue/ST-shujuku-rebuild' },
        ],
        sidebar: [
          {
            text: '文档导航',
            items: [
              { text: '项目概览', link: '/' },
              { text: '更新日志', link: '/CHANGELOG' },
            ],
          },
        ],
        socialLinks: [{ icon: 'github', link: 'https://github.com/jiozhaoyue/ST-shujuku-rebuild' }],
        search: { provider: 'local' },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'ST-shujuku-rebuild',
      description: 'Structured memory & tabular database extension for SillyTavern',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Changelog', link: '/en/CHANGELOG' },
          { text: 'GitHub', link: 'https://github.com/jiozhaoyue/ST-shujuku-rebuild' },
        ],
        sidebar: [
          {
            text: 'Documentation',
            items: [
              { text: 'Overview', link: '/en/' },
              { text: 'Changelog', link: '/en/CHANGELOG' },
            ],
          },
        ],
        socialLinks: [{ icon: 'github', link: 'https://github.com/jiozhaoyue/ST-shujuku-rebuild' }],
        search: { provider: 'local' },
      },
    },
  },
});
