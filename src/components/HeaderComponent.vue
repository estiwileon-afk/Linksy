<script setup>
import { useRouter } from 'vue-router';
import BotonComponent from './BotonComponent.vue';
const router = useRouter()
</script>
<template>
    <header class="bg-white rounded-xl mt-3 w-[85%] h-16 flex justify-between px-4 items-center shadow-lg sticky top-3 header">
        <div class="flex items-center gap-2 h-[90%]"> 

          <img class="h-11 w-11" src="/icon.webp" alt="Logo">
        <h1 class="font-bold text-3xl text-blue-600">Linksy</h1>
        <input class="rounded-3xl bg-slate-100 w-100 h-[70%] ml-5 px-4 focus:outline-blue-600" type="text" id="buscar" placeholder="Buscar">
        </div>
        <div @click="router.push('/Perfil')" class="flex items-center gap-4 cursor-pointer">
            <img class="w-10 h-10 rounded-full" src="https://pbs.twimg.com/media/Fyxa8k_WIAYeOLD.jpg" alt="">
        </div>
        
    </header> 
</template>
