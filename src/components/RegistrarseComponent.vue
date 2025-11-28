<script setup>
import BotonComponent from './BotonComponent.vue';

</script>
<template>
    <form class="flex flex-col gap-2 flex-1 w-full ">
        <label class="font-semibold" for="name">Nombre Completo</label>
        <input class="p-2 px-3 border-2 border-slate-200 h-12 rounded-3xl focus:outline-blue-600" type="text" id="name" placeholder="Nombre Ejemplo">
        <label class="font-semibold" for="email">Email</label>
        <input class="p-2 px-3 border-2 border-slate-200 h-12 rounded-3xl focus:outline-blue-600" type="email" id="email" placeholder="ejemplo@gmail.com">
        <label class="font-semibold" for="email">Contraseña</label>
        <input class="p-2 px-3 border-2 border-slate-200 h-12 rounded-3xl focus:outline-blue-600" type="password" id="password" placeholder="********">
        <BotonComponent class="mt-4 text-white">Crear Cuenta</BotonComponent>
        <p class="text-sm text-slate-600 text-center">Tu privacidad es importante para nosotros.</p>
    </form>
</template>