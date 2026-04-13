import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// 1. 新增：导入path模块（Node.js内置，无需安装）
import path from 'path'

export default defineConfig({
  base: './', 
  plugins: [vue()],
  // 2. 新增：配置路径别名（解决@导入问题）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src') // @ 指向src目录
    }
  },
  server: {
    port: 8080,
    // 3. 关键修改：调整proxy，适配本地后端（注释掉原有无效proxy，或修改为本地后端）
    proxy: {
      // 方案1：注释掉原有proxy（推荐，因为我们直接在api.js里指定baseURL）
      // '/api': {
      //   target: 'https://vhyflaksz1.fy.takin.cc',
      //   changeOrigin: true,
      //   secure: false
      // }

      // 方案2（可选）：把proxy指向本地后端，api.js里的baseURL改为'/api'即可
      // '/api': {
      //   target: 'http://127.0.0.1:5000',
      //   changeOrigin: true,
      //   secure: false
      // }
    }
  }
})