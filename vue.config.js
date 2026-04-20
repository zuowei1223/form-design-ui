'use strict'
const defaultSettings = require('./src/settings.js')
const path = require('path');
function resolve(dir) {
  return path.join(__dirname, dir);
}
const name = defaultSettings.title
const port = 7071; // dev port

module.exports = {
  // ========== 核心配置：publicPath（解决资源路径的关键） ==========
  publicPath: '/',
  outputDir: 'dist',
  assetsDir: 'static',
  lintOnSave: false, // 关闭运行时的ESLint校验
  filenameHashing: true,
  productionSourceMap: false,
  css: {
    loaderOptions: {
      sass: {
        // 全局注入 Sass 兼容配置，解决除法警告
        prependData: `
          @use "sass:math";
          $SASS_DIVISION_WARNINGS: false;
        `,
        // 确保使用 dart-sass 而非 node-sass
        implementation: require('sass'),
        sassOptions: {
          outputStyle: 'expanded',
          quietDeps: true, // 屏蔽 node_modules 内的 Sass 警告（可选）
        }
      },
      less: {
        modifyVars: {
          'primary-color': '#13c2c2',
          'layout-color': '#9867f7'
        },
        javascriptEnabled: true
      }
    }
  },
  devServer: {
    hot: true,
    disableHostCheck: true,
    port: port,
    open: false,
    overlay: {
      warnings: false,
      errors: true,
    },
    contentBase: './',
    proxy: {
      '/server_cgi': {
        target: 'http://localhost:8116/',
        changeOrigin: true,
        pathRewrite: {
          '^/server_cgi': '/'
        }
      }
    }
  },
  // 自定义webpack配置
  configureWebpack: {
    resolve: {
      alias: {
        '@': resolve('src'),
      },
    },
    devtool: 'source-map',
    // 开发环境关闭缓存，确保配置生效
    cache: false
  },

  // 链式配置
  chainWebpack: config => {
    // 禁用 webpack 自带的压缩插件
    config.optimization.minimize(false);
    
    // 配置 svg-sprite-loader
    config.module
      .rule('svg')
      .exclude.add(resolve('src/icons/svg'))
      .end()
    
    config.module
      .rule('svg-sprite')
      .test(/\.svg$/)
      .include
      .add(resolve('src/icons/svg'))
      .add(resolve('src/icons/ve'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()
  }
};