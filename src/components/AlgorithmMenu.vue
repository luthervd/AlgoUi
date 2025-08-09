<template>
  <nav class="alg-menu" aria-label="Algorithm selection">
    <h2 class="title">Algorithms</h2>
    <ul>
      <li>
        <button class="alg-btn" @click="go('bubble-sort')" :class="{ active: activeId === 'bubble-sort' }">
          Bubble Sort
        </button>
      </li>

    </ul>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const activeId = ref('bubble-sort');

function go(id: string) {
  activeId.value = id;
}
</script>

<style scoped>
.alg-menu { width: 220px; padding: 1rem 1rem 2rem; background: #1f2933; color:#f5f7fa; display:flex; flex-direction:column; gap: .75rem; }
.title { font-size:1rem; letter-spacing:.5px; font-weight:600; margin:0 0 .25rem; text-transform:uppercase; color:#cbd2d9; }
ul { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:.25rem; }
.alg-btn { all:unset; cursor:pointer; padding:.55rem .7rem; border-radius:4px; font-size:.85rem; line-height:1.1; background:transparent; color:#f5f7fa; transition:background .15s, color .15s; }
.alg-btn:hover { background:#323f4b; }
.alg-btn.active { background:#42b883; color:#fff; }
.alg-btn:focus-visible { outline:2px solid #42b883; outline-offset:2px; }
@media (max-width: 720px) { .alg-menu { width: 170px; padding:.75rem; } }
</style>
