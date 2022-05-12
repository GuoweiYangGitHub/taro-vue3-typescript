# 京A项目

## 技术框架

- taro + vue3 + typescript +nutui + pinia

## 链接

- [taro](https://taro-docs.jd.com/taro/docs/GETTING-STARTED)
- [vue3](https://v3.cn.vuejs.org/)
- [typescript](https://www.tslang.cn/docs/home.html)
- [nutui](https://nutui.jd.com/3x/index.html#/icon)
- [pinia](https://pinia.vuejs.org/core-concepts/outside-component-usage.html#single-page-applications)

## 开发

### 快速开始

```js
// npm install

// npm run dev:weapp
```

### 命名规范

> 大部分都是用驼峰命名。部分使用首字母驼峰命名法。

- `components` 里面使用首字母驼峰命名法。 例如： `Navbar`
- `pages` 里面的`变量`使用驼峰命名法。例如：`badgeHall`
- `styles` 里面的`变量`及`类名`使用驼峰命名法。例如：`navbarHeight`
- `enums` 枚举里面的枚举 使用`首字母驼峰命名法`。例如：`RequestEnum`
- `types` 里面使用`首字母驼峰命名法`。例如：`RetryRequest`

## 目录结构

```text
jinga
 ├── babel.config.js
 ├── config
 │   ├── dev.js
 │   ├── index.js
 │   └── prod.js
 ├── global.d.ts
 ├── package-lock.json
 ├── package.json
 ├── project.config.json
 ├── project.private.config.json
 ├── project.tt.json
 ├── README.md
 ├── src
 │   ├── api
 │   │   ├── errorCodeMap.ts
 │   │   ├── index.ts
 │   │   ├── request.ts
 │   │   └── service
 │   │       ├── center.ts
 │   │       ├── home.ts
 │   │       ├── uploadPicture.ts
 │   │       └── user.ts
 │   ├── app.config.ts
 │   ├── app.scss
 │   ├── app.ts
 │   ├── assets
 │   │   ├── images
 │   │   │   ├── headers.png
 │   │   │   ├── page-bg.jpg
 │   │   │   └── tabbar
 │   │   └── index.ts
 │   ├── components
 │   │   ├── Container.vue
 │   │   ├── index.ts
 │   │   └── Navbar.vue
 │   ├── custom-tab-bar
 │   │   ├── index.scss
 │   │   └── index.vue
 │   ├── enums
 │   │   ├── httpEnum.ts
 │   │   └── setting.ts
 │   ├── hooks
 │   │   └── index.ts
 │   ├── index.html
 │   ├── pages
 │   ├── plugins
 │   │   ├── index.ts
 │   │   ├── mui.ts
 │   │   └── nutui.ts
 │   ├── setting.ts
 │   ├── store
 │   │   ├── index.ts
 │   │   └── modules
 │   │       ├── index.ts
 │   │       ├── model.ts
 │   │       └── user.ts
 │   ├── styles
 │   │   ├── index.scss
 │   │   └── variables.scss
 │   └── utils
 ├── startand
 │   ├── common
 │   │   └── index.ts
 │   └── packages
 │       ├── burying
 │       │   ├── cct-wxa-conf.js
 │       │   ├── cct-wxa.js
 │       │   └── regenerator
 │       ├── cepTrack
 │       │   └── index.ts
 │       ├── log
 │       │   └── index.js
 │       ├── sentry
 │       │   ├── sentry-mina.js
 │       │   └── sentry.init.js
 │       └── sha
 │           ├── s.js
 │           └── sha512.js
 ├── tsconfig.json
 ├── types
 │   ├── axios.d.ts
 │   ├── global.d.ts
 │   ├── index.d.ts
 │   ├── setting.d.ts
 │   ├── store.d.ts
 │   └── utils.d.ts
 └── yarn.lock

```
