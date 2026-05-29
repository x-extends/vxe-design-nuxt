import VxeUIDesign from 'vxe-design'
import { ModuleOptions } from '../types'
import { defineNuxtPlugin, useRuntimeConfig } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const moduleOptions = config.public.vxeDesignSetting as ModuleOptions

  // 应用全局配置
  if (moduleOptions.globalConfig) {
    VxeUIDesign.setConfig(moduleOptions.globalConfig)
  }

  nuxtApp.vueApp.use(VxeUIDesign)
})
