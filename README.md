# 京A项目

## 技术框架

- taro + vue3 + typescript +nutui + pinia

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
 │   │   ├── badgeHall
 │   │   │   ├── index.config.ts
 │   │   │   ├── index.scss
 │   │   │   └── index.vue
 │   │   ├── center
 │   │   │   ├── index.config.ts
 │   │   │   ├── index.scss
 │   │   │   └── index.vue
 │   │   ├── index
 │   │   │   ├── index.config.ts
 │   │   │   ├── index.scss
 │   │   │   └── index.vue
 │   │   ├── loading
 │   │   │   ├── index.config.ts
 │   │   │   ├── index.scss
 │   │   │   └── index.vue
 │   │   └── mall
 │   │       └── shop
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
