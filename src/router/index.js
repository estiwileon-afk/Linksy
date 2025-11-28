import { createRouter } from "vue-router";
import Login from "../Views/Login.vue";
import { createWebHistory } from "vue-router";
import Inicio from "../Views/Inicio.vue";
import Perfil from "../Views/Perfil.vue";
import Publicaciones from "../Views/Publicaciones.vue";


const router = createRouter({
    history: createWebHistory(),
    routes:[
        {path:'/',name:'Registro', component: Login},
        {path:'/Inicio',name:'Inicio', component: Inicio,
            children: [
                {path:'',name:'inicio-default', component: Publicaciones}
            ]
        },
        {path:'/Perfil',name:'Perfil', component: Perfil}
    ],
    scrollBehavior(to, from, savedPosition){
        if(savedPosition){
            return savedPosition
        }else{
            return {top: 0}
        }
    }
})
export default router
