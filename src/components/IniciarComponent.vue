<script setup>
import { useRouter } from 'vue-router';
import BotonComponent from './BotonComponent.vue';
const router = useRouter()
function irInicio() {
    router.push('/Inicio')
}
</script>
<template>
    <form class="flex flex-col gap-2 flex-1 w-full">
        
        <label class="font-semibold" for="email">Email</label>
        <input class="p-2 px-3 border-2 border-slate-200 h-12 rounded-3xl focus:outline-blue-600" type="email" id="email" placeholder="ejemplo@gmail.com">
        <label class="font-semibold" for="email">Contraseña</label>
        <input class="p-2 px-3 border-2 border-slate-200 h-12 rounded-3xl focus:outline-blue-600" type="password" id="password" placeholder="••••••••">
        <BotonComponent @click="irInicio" class="mt-4 text-white">Iniciar Sesión</BotonComponent>
        <p class="text-sm text-slate-600 text-center">Tu privacidad es importante para nosotros.</p>
    </form>
</template>