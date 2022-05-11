const path = require("path");

const sassImporter = function (url) {
  if (url[0] === "~" && url[1] !== "/") {
    return {
      file: path.resolve(__dirname, "..", "node_modules", url.substr(1)),
    };
  }

  const reg = /^@styles\/(.*)/;

  return {
    file: reg.test(url)
      ? path.resolve(__dirname, "..", "src/styles", url.match(reg)[1])
      : url,
  };
};

const config = {
  projectName: "jinga",
  date: "2022-5-9",
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
    375: 2 / 1
  },
  sourceRoot: "src",
  outputRoot: `dist/${process.env.TARO_ENV}`,
  plugins: ["@tarojs/plugin-html","taro-plugin-pinia"],
  sass: {
    resource: [
      path.resolve(__dirname, "..", "src/styles/index.scss"),
      path.resolve(__dirname, "..", "src/styles/variables.scss"),
    ],
    data: `@import "@nutui/nutui-taro/dist/styles/variables.scss";`,
    importer: sassImporter,
  },
  defineConstants: {
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: true,
  },
  alias: {
    "@/components": path.resolve(__dirname, "..", "src/components"),
    "@/utils": path.resolve(__dirname, "..", "src/utils"),
    "@/styles": path.resolve(__dirname, "..", "src/styles"),
    "@/assets": path.resolve(__dirname, "..", "src/assets"),
    "@/api": path.resolve(__dirname, "..", "src/api"),
    "@/store": path.resolve(__dirname, "..", "src/store"),
    "@/hooks": path.resolve(__dirname, "..", "src/hooks"),
    "@/plugins": path.resolve(__dirname, "..", "src/plugins"),
    "@/setting": path.resolve(__dirname, "..", "src/setting.ts"),
    "@/enums": path.resolve(__dirname, "..", "src/enums"),
    "~/common": path.resolve(__dirname, "..", "startand/common"),
    "~/packages": path.resolve(__dirname, "..", "startand/packages"),
    "/@/types": path.resolve(__dirname, "..", "startand/types"),

  },
  copy: {
    patterns: [],
    options: {},
  },
  framework: "vue3",
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {
          selectorBlackList: [/nut-/]
        }
      },
      url: {
        enable: true,
        config: {
          limit: 1024, // 设定转换尺寸上限
        },
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: "module", // 转换模式，取值为 global/module
          generateScopedName: "[name]__[local]___[hash:base64:5]",
        },
      },
    },
  },
  h5: {
    publicPath: "/",
    staticDirectory: "static",
    esnextModules: ["nutui-taro"],
    postcss: {
      autoprefixer: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: "module", // 转换模式，取值为 global/module
          generateScopedName: "[name]__[local]___[hash:base64:5]",
        },
      },
    },
  },
};

module.exports = function (merge) {
  if (process.env.NODE_ENV === "development") {
    return merge({}, config, require("./dev"));
  }
  return merge({}, config, require("./prod"));
};
