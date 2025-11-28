<script setup>
import { computed, ref } from 'vue';
import BotonComponent from './BotonComponent.vue';

const comentario = ref('')
const cantidadLetras = computed(() => {
    if(comentario.value.length > 99){

        return cantidadLetras.value + 1
    }
    return comentario.value.length
})

</script>
<template>
    <div class="flex flex-col w-[60%] h-max shadow-lg bg-white rounded-xl p-8 self-center justify-between gap-5">
        <div class="flex justify-between w-full gap-6">
            <img height="50" width="50" class=" object-cover w-12  rounded-full h-12" src="https://pbs.twimg.com/media/Fyxa8k_WIAYeOLD.jpg" alt="">
            <textarea :disabled="comentario.length > 99 ? true : false" class=" rounded-2xl resize-none w-full border-2 border-slate-200 bg-slate-100 px-4 py-3" placeholder="Escribe un comentario..." name="texto" id="texto" cols="30" rows="5" v-model="comentario"></textarea>
        </div>
        <div class="flex justify-between items-end w-full">
            <div class="flex gap-1 items-center cursor-pointer hover:text-blue-600 text-slate-500 transition-all duration-200">
            
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image-icon lucide-image  "><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            <p class=" text-sm font-semibold" >Subir Imagen</p>
            </div>
            
            <div class="flex gap-4 items-center">
                <p class="font-semibold text-slate-700">{{cantidadLetras}}/100</p>
                <BotonComponent @click="comentario = ''" class="px-4 h-auto py-2 text-white">Publicar</BotonComponent>
            </div>
        </div>
    </div>
</template>