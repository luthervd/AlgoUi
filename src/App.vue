<template>
  <div class="layout">
  <AlgorithmMenu @select="onSelect" />
    <section class="app-shell">
      <main class="content">
      <AlgorithmMeta v-if="meta" :meta="meta" />
      </main>
    </section>
  </div>
</template>

<script setup lang="ts">
import AlgorithmMenu from './components/AlgorithmMenu.vue';
import AlgorithmMeta from './components/AlgorithmMeta.vue';
import { ref } from 'vue';
import type { AlgorithmMeta as AlgoMeta } from './Algorithms/models';

const meta = ref<AlgoMeta | undefined>(undefined);

function onSelect(metaPayload: AlgoMeta) {
    if(metaPayload){
      meta.value = metaPayload
    }
}
</script>

<style scoped>
* { box-sizing: border-box; }
.layout { display:flex; min-height:100vh; font-family: system-ui, Avenir, Helvetica, Arial, sans-serif; }
.app-shell { flex:1; display:flex; flex-direction:column; padding: 1.5rem 2rem 2.5rem; }
header { margin-bottom: 1.25rem; }
h1 { font-size: 1.9rem; margin: 0; font-weight:600; letter-spacing:.5px; }
.content { flex:1; }
@media (max-width: 900px) {
  .layout { flex-direction:row; }
  h1 { font-size:1.6rem; }
}
</style>
