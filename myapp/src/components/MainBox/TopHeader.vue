

<template>
   <el-header>
    <div>实验室管理系统</div>
    <div>
        <span style="line-height: 40px;">欢迎{{ user.username }}回来</span>
        <el-dropdown>
            <el-avatar :size="40" :src="circleUrl" />
            <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item>{{ user.role.roleName }}</el-dropdown-item>
                <el-dropdown-item @click="handleExit">退出</el-dropdown-item>
            </el-dropdown-menu>
            </template>
        </el-dropdown>
    </div>
   </el-header>
</template>

<script setup>
import {useUserStore} from '../../store/useUserStore.js'
import {useRouterStore} from '../../store/useRouterStore.js'

import {useRouter} from 'vue-router'
const {changeUser,user} = useUserStore()
const {changeRouter} = useRouterStore()
const router = useRouter()

//头像在public
const circleUrl='/avatar.png'

//assets  webpack require("../../assets/avatar.png")
//assets vite
// const circleUrl1 = new URL('../../assets/avatar.png',import.meta.url).href

const handleExit = ()=> {
    changeUser({})

    //跳转到登录页面
    router.push("/login")
    changeRouter(false)
}

</script>

<style lang="scss" scoped>
.el-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #0d47a1;
    color: white;
}
</style>