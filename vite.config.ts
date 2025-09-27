import { defineConfig } from 'vite'
import { normalizePath } from 'vite';
//引入path包注意两点：
//1.为避免类型报错，你需要通过`pnpm i @types/node -D`安装类型
//2.tsconfig.node.json中设置`allowSyntheticDefaultImports:true`，以允许下面的default导入
import path from 'path'
import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer';
import windi from "vite-plugin-windicss";
import viteEslint from 'vite-plugin-eslint';
import viteStylelint from '@amatlash/vite-plugin-stylelint';
//用normalizePath解决window下的路径问题
const variablePath = normalizePath(path.resolve('./src/variable.scss'));

// https://vitejs.dev/config/
export default defineConfig({
  //css相关的配置
  css: {
    preprocessorOptions: {
      scss: {
        //additionalData的内容会在每个scss文件的开头自动注入
        additionalData: `@import "${variablePath}";`
      }
    },
    modules: {
      //一般我们可以通过generateScopedName属性来对生成的类名进行自定义
      //其中，name表示当前文件名，local表示类名
      generateScopedName: "[name]__[local]___[hash:base64:5]"
    },
    postcss: {
      plugins: [
        autoprefixer({
          //指定目标浏览器
          overrideBrowserslist: ['Chrome > 40', 'ff > 31', 'ie 11']
        })
      ]
    }
  },
  //手动指定项目根目录位置
  //root:path.join(__dirname,'src')
  plugins: [react({
    babel: {
      plugins: [
        //适配styled-component
        "babel-plugin-styled-components",
        //适配emotion
        "@emotion/babel-plugin"
      ]
    },
    //注意：对于emotion，需要单独加上这个配置
    //通过`@emotion/react`包编译emotion中的特殊jsx语法
    jsxImportSource: "@emotion/react"
  }),
  windi(),
  viteEslint(),
  viteStylelint({
    exclude:/windicss|node_modules/
  }),
  ],
})


