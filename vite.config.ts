import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import AutoImport from 'unplugin-auto-import/vite';
// 导入图标自动引入插件
import Icons from 'unplugin-icons/vite';
import IconsResolver from 'unplugin-icons/resolver';
import viteCompression from 'vite-plugin-compression';
import { visualizer } from 'rollup-plugin-visualizer';
import postcssPxToRem from 'postcss-pxtorem'
import ip from 'ip' //


export default defineConfig({
  plugins: [vue(), visualizer({ open: true }),
  {
    ...viteCompression(),
    apply: 'build',
  },
  Components({
    resolvers: [
      ElementPlusResolver(),  // 按需引入 Element Plus
      // 添加图标自动引入解析器
      IconsResolver({
        enabledCollections: ['ep'], // ep 是 Element Plus 的图标集
      }),
    ],
    dts: 'src/types/components.d.ts'
  }),
  AutoImport({
    resolvers: [ElementPlusResolver({directives:true})],
    dts: 'src/types/auto-imports.d.ts',
  }),
  // 添加图标自动引入插件
  Icons({
    autoInstall: true,
  }),
  ],
  //这里进行配置别名
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@/assets/styles/_globals.scss" as *;'
      }
    },
    postcss: {
      plugins: [
        postcssPxToRem({
          rootValue: 37.5,  // 375设计稿写37.5；750设计稿写75
          propList: ['*'],  // 把所有 px 都转 rem
          minPixelValue: 1, // 小于1px不转
          selectorBlackList: ['ignore-'] // 忽略以 ignore- 开头的类名
        })
      ]
    }
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue', 'pinia', 'vue-router'],
          elementIcons: ['@element-plus/icons-vue'],
        },
        chunkFileNames: "static/js/[name]-[hash].js",
        entryFileNames: "static/js/[name]-[hash].js",
        assetFileNames: "static/[ext]/[name]-[hash].[ext]",
      },
    },
  },
  server: {
    open: true,
    port: 8099, //启动端口
    hmr: {
      host: '127.0.0.1',
      port: 8080
    },
    host: "0.0.0.0",
    // 设置 https 代理
    proxy: {
      "/api": {
        target: `http://${ip.address()}:8999`,
        changeOrigin: true,
      },
      "/oauth2": {
        target: `http://${ip.address()}:8999`,
        changeOrigin: true,
      },
      "/upload": {
        target: `http://${ip.address()}:8999`,
        changeOrigin: true,
      },
      "/static": {
        target: `http://${ip.address()}:8999`,
        changeOrigin: true,
      },
      "/ws": {
        target: `ws://${ip.address()}:8999`,
        changeOrigin: true,
        ws:true,
      }
    }
  }
});