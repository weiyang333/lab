

// 这里用来管理router的config函数，从而可以控制配置路由

import {defineStore} from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore("user",() => {
    const user = ref({}) //全局可用

    const changeUser = (value)=> {
        user.value = value
    }

    return {
        user,
        changeUser
    }
},{
    //可以使其持久化存储
    persist:true
})