<script setup>
import BotonComponent from "../components/BotonComponent.vue";
</script>

<template>
  <section class="flex gap-8 p-8 w-full">
    <div class="w-1/3 flex gap-6 min-h-screen flex-col ">
      <div class="flex justify-between items-center">
        <img class="rounded-full shadow-lg" width="120" height="120" src="https://pbs.twimg.com/media/Fyxa8k_WIAYeOLD.jpg" alt="" />
        <p class="text-xl font-semibold">Estiff Leon Yalico</p>
      </div>
      <div class="flex flex-col gap-4">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut earum
          consequuntur dicta fugit repellat cum, nemo, molestias dolorem quod
          facilis laboriosam recusandae, perferendis quisquam vitae. Soluta
          tenetur odio quaerat asperiores!
        </p>
        <BotonComponent>Seguir</BotonComponent>
      </div>
      <div class="flex justify-between">
        <div class="border-2 rounded-lg flex flex-col p-2 px-2.5 border-slate-300">
          <p class="font-bold text-xl text-slate-900">1234</p>
          <p class="text-slate-700">Seguidores</p>
        </div>
        <div>
          <p>6</p>
          <p>Publicaciones</p>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-6  content-start w-full p-10">
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      <div class="aspect-square">
        <img
          class="w-max h-full object-cover rounded-xl"
          src="https://img1.wallspic.com/crops/2/2/7/7/77722/77722-luces_de_navidad-gatito-decoracion_de_la_navidad-bigote-gato-2048x1152.jpg" alt=""/>
      </div>
      
      

      
    </div>
  </section>
</template>
