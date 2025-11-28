<script setup>
import BotonComponent from "../components/BotonComponent.vue";

</script>

<template>
  <section class="flex  p-10 py-3 w-full min-h-dvh gap-10 justify-center ">
    <div class="w-1/3 flex gap-6 min-h-screen flex-col ">
      <div class="flex gap-10 items-center">
        <img class="rounded-full shadow-lg" width="120" height="120" src="https://pbs.twimg.com/media/Fyxa8k_WIAYeOLD.jpg" alt="" />
        <p class="text-2xl font-semibold">Estiff Leon Yalico</p>
      </div>
      <div class="flex flex-col gap-4">
        <p class="text-slate-700">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut earum
          consequuntur dicta fugit repellat cum, nemo, molestias dolorem quod
          facilis laboriosam recusandae, perferendis quisquam vitae. Soluta
          tenetur odio quaerat asperiores!
        </p>
        <div class="flex gap-4 tetx-slate-900">
          <BotonComponent class="w-full text-white rounded-3xl!">Seguir</BotonComponent>
          <BotonComponent class="text-slate-900 bg-slate-200 w-full rounded-3xl!">Mensaje</BotonComponent>
        </div>
        
      </div>
      <div class="flex gap-4 ">
        <div class="border-2 rounded-lg flex flex-col p-2 px-2.5 border-slate-300 w-full">
          <p class="font-bold text-xl text-slate-900">1234</p>
          <p class="text-slate-700">Seguidores</p>
        </div>
        <div class="border-2 rounded-lg flex flex-col p-2 px-2.5 border-slate-300 w-full">
          <p class="font-bold text-xl text-slate-900">6</p>
          <p class="text-slate-700">Publicaciones</p>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-3  gap-x-3  max-h-[80vh] w-max">
      <div class="h-60  w-full flex justify-items-center justify-center">
        <img
          class="h-full aspect-square object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
       <div class="h-60  w-full flex justify-items-center justify-center">
        <img
          class="h-full aspect-square object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
       <div class="h-60  w-full flex justify-items-center justify-center">
        <img
          class="h-full aspect-square object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
       <div class="h-60  w-full flex justify-items-center justify-center">
        <img
          class="h-full aspect-square object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
     
     
     

      
    </div>
  </section>
</template>
