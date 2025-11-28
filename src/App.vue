<script setup>
import { useRoute } from 'vue-router';
import HeaderComponent from './components/HeaderComponent.vue';


</script>

<template>
  <main class="flex flex-col items-center bg-slate-100 gap-6 min-h-screen">
  <HeaderComponent v-if="$route.name !== 'Registro'"></HeaderComponent>
  
    <router-view></router-view>
  </main>
</template>


