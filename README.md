[![github star](https://img.shields.io/github/stars/x-extends/vxe-design-nuxt.svg)](https://github.com/x-extends/vxe-design-nuxt/stargazers)
[![npm version](https://img.shields.io/npm/v/vxe-design-nuxt.svg?style=flat-square)](https://www.npmjs.com/package/vxe-design-nuxt)
[![NodeJS with Webpack](https://github.com/x-extends/vxe-design-nuxt/actions/workflows/webpack.yml/badge.svg)](https://github.com/x-extends/vxe-design-nuxt/actions/workflows/webpack.yml)
[![npm downloads](https://img.shields.io/npm/dt/vxe-design-nuxt.svg?style=flat-square)](https://npm-stat.com/charts.html?package=vxe-design-nuxt)
[![issues](https://img.shields.io/github/issues/x-extends/vxe-design-nuxt.svg)](https://github.com/x-extends/vxe-design-nuxt/issues)
[![issues closed](https://img.shields.io/github/issues-closed/x-extends/vxe-design-nuxt.svg)](https://github.com/x-extends/vxe-design-nuxt/issues?q=is%3Aissue+is%3Aclosed)
[![pull requests](https://img.shields.io/github/issues-pr/x-extends/vxe-design-nuxt.svg)](https://github.com/x-extends/vxe-design-nuxt/pulls)
[![pull requests closed](https://img.shields.io/github/issues-pr-closed/x-extends/vxe-design-nuxt.svg)](https://github.com/x-extends/vxe-design-nuxt/pulls?q=is%3Apr+is%3Aclosed)
[![npm license](https://img.shields.io/github/license/mashape/apistatus.svg)](LICENSE)

# Vxe Design Nuxt

> [Vxe Design](https://vxeui.com) module for [Nuxt](https://nuxt.com)

## Features

- Automatically import components and styles on demand.

## Installation

```bash
npm install vxe-design-nuxt -D
```

## Configuration

```ts
export default defineNuxtConfig({
  modules: [
    'vxe-design-nuxt'
  ],
  vxeDesignSetting: {
    // global: true // 是否全局加载，如果 false 则按需加载
  }
})
```

## Usage

```vue
<template>
  <div>
    <vxe-form-design :widgets="formDesignWidgets" :height="800" />
  </div>
</template>

<script>
export default {
  data() {
    const formDesignWidgets = [
      {
        group: 'base',
        children: [
          'VxeInput',
          'VxeTextarea',
          'VxeSelect',
          'VxeSwitch',
          'VxeRadioGroup',
          'VxeCheckboxGroup'
        ]
      }
    ]
    return {
      formDesignWidgets
    }
  }
}
</script>
```

Reference [Nuxt documentation](https://nuxt.com/docs/guide/directory-structure/components) and [playground](./playground/app.vue) use.

## Development

- Run `npm run update i` to install the dependencies.
- Run `npm run run` to start playground in development mode.
- Run `npm run build` to build this project.
