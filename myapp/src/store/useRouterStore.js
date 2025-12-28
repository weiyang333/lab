

// 这里用来管理router的config函数，从而可以控制配置路由

import {defineStore} from 'pinia'
import { ref } from 'vue'

export const useRouterStore = defineStore("router",() => {
    const isGetterRouter = ref(false) //全局可用

    const changeRouter = (value)=> {
        isGetterRouter.value = value
    }

    return {
        isGetterRouter,
        changeRouter
    }
})