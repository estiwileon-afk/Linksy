<script setup>
import { ref } from "vue";
import RegistrarseComponent from "../components/RegistrarseComponent.vue";
import IniciarComponent from "../components/IniciarComponent.vue";

const loginSelect = ref("registrarse");

</script>
<template>
  <section class="w-dvw h-dvh bg-slate-100 flex justify-center items-center ">
    <div class="bg-white w-100 h-[93dvh] rounded-xl py-7 p-10 flex flex-col items-center justify-between shadow-lg shadow-black/30 gap-4 max-sm:w-[90vw] max-sm:p-8  max-sm:h-[60%] ">
    <div class="flex  w-full justify-center gap-3 items-center ">
        <img height="70" width="70" src="/icon.webp" alt="icon">
<h1 class="text-5xl font-bold text-blue-600">Linksy</h1>
    </div>
      
      <div class="w-full p-1 bg-slate-100 rounded-lg h-12 flex items-center font-semibold">
        <button @click="loginSelect = 'registrarse'" class="cursor-pointer  rounded-md h-full w-1/2" :class="loginSelect === 'registrarse' ? 'bg-white text-blue-600' : ''">Registrarse</button> 
        <button @click="loginSelect = 'login'" class="cursor-pointer h-full w-1/2 rounded-md" :class="loginSelect === 'login' ? 'bg-white text-blue-600' : ''">Iniciar Sesión</button>
      </div>
     
      <RegistrarseComponent v-if="loginSelect === 'registrarse'"></RegistrarseComponent>
      <IniciarComponent v-else></IniciarComponent>
      
      
      
    </div>
  </section>
</template>

