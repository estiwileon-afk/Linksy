<script setup>
import { ref } from 'vue';

const likes = ref(0)
const isLike = ref(false)
function darLike() {
  
  if(!isLike.value){
    likes.value = likes.value + 1
    isLike.value = true
  }else{
    likes.value = likes.value - 1
    isLike.value = false
  }
}
</script>
<template>
  <div class="bg-white rounded-xl p-6 px-8 flex flex-col items-center gap-3 w-[60%] self-center shadow-md shadow-slate-300">
    <div class="w-full flex gap-3 items-center border-slate-200 border-b-2 pb-3">
     
      <img class="w-12 h-12 rounded-full" src="https://pbs.twimg.com/media/Fyxa8k_WIAYeOLD.jpg" alt="">
      <div class="flex flex-col text-md ">
        <span class="font-bold">Estiff Leon</span>
        <p class="text-slate-600 text-sm ">Hace 2 horas</p>
      </div>
    </div>
    <div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit repellat
        quaerat nihil labore facere, architecto vel inventore, in dignissimos
        iure, perferendis voluptas eos at quae? Nemo autem facilis molestiae
        reprehenderit?
      </p>
    </div>
    <div class="w-full flex justify-center">
      <img loading="eager" class="min-w-full max-h-[400px] rounded-lg object-cover" src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt="" />
    </div>
    <div class="flex gap-5 w-full border-slate-200 border-t-2 pt-4 font-semibold">
      <div @click="darLike"  class=" w-22 justify-center flex gap-2 rounded-3xl  px-5 py-3 items-end cursor-pointer hover:scale-110 duration-300 transition-all " :class=" isLike ? 'text-red-600 bg-red-100 hover:bg-red-200 hover:shadow-red-300 hover:shadow-md' : 'text-red-600 hover:text-red-700 hover:bg-red-200 bg-red-100 hover:shadow-red-300 hover:shadow-md'">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" :fill="isLike ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-icon lucide-heart"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
        <p class="w-3 text-lg leading-4.5 ">{{ likes }}</p> 
      </div>
      <div class="text-blue-600 w-22 flex justify-center gap-2 rounded-3xl bg-blue-100 px-5 py-3 items-end cursor-pointer hover:scale-110 duration-300 transition-all hover:text-blue-700 hover:bg-blue-200">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-icon lucide-message-circle"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>
        <p class="w-3 text-lg leading-4.5 ">1</p>
        <div class=""></div>
      </div>
    </div>
  </div>
</template>
