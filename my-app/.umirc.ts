// .umirc.ts
import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},       // 权限开启
  model: {},        // 数据流开启
  initialState: {},
  request: {},      // 请求开启
  layout: {},

  routes: [
    { path: '/', redirect: '/home' },
    { name: '登录', path: '/login', component: './Login', hideInMenu: true, layout: false },
    { name: '首页', path: '/home', component: './Home' },
    { name: '权限演示', path: '/access', component: './Access' },
    { name: 'CRUD 示例', path: '/table', component: './Table' },
  ],

  npmClient: 'npm',
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:3007',
      changeOrigin: true,
    },
    '/admin': {
      target: 'http://127.0.0.1:3007',
      changeOrigin: true,
    },
  },
});