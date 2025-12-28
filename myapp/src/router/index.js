

// 下载vue-router

import {createRouter,createWebHashHistory} from 'vue-router'
import Login from '../views/Login.vue'
import MainBox from '../views/MainBox.vue'
import RouterConfig from './config.js'
import { useRouterStore } from '../store/useRouterStore.js'
import { useUserStore } from '../store/useUserStore.js'
import NotFound from '../views/notfound/NotFound.vue'

const routes = [
    {
        path:"/login",
        name:"login",
        component:Login
    },
    {
        path:"/mainbox",
        name:"mainbox",
        component:MainBox
    },

]

const router = createRouter({
    history:createWebHashHistory(),  //  #/login
    routes
})

// 添加路由
// router.addRoute("mainbox",{
//     path:"/index",
//     components:Home
// })

// 路由拦截
router.beforeEach((to,from,next)=> {
    const {isGetterRouter} = useRouterStore()
    const {user} = useUserStore()
    if(to.name === "login") {
        next()
    }else {

        if(!user.role) {
            // 跳转登录
            next({
                path:"/login"
            })
        }else {
            if (!isGetterRouter) {
                //移走mainbox
                router.removeRoute("mainbox")
                // 配置路由
                ConfigRouter()
                next({
                    path:to.fullPath
                })
            }else {
                next()

            }
        }
    }
})

const ConfigRouter = () => {
    //创建mainbox
    router.addRoute({
        path:"/mainbox",
        name:"mainbox",
        component:MainBox
    })
    let {changeRouter} = useRouterStore()
    RouterConfig.forEach(item => {
       checkPermission(item.path) && router.addRoute("mainbox",item)
    })

    // 重定向
    router.addRoute("mainbox",{
        path:"/",
        redirect:"/index"
    })

    // 404
    router.addRoute("mainbox",{
        path:"/:pathMatch(.*)*",
        name:"not found",
        component:NotFound
    })

    // console.log(router.getRoutes());
    

    // true
    changeRouter(true)
}


const checkPermission = (path)=> {
    const {user} = useUserStore()
    return user.role.rights.includes(path)
}
export default router