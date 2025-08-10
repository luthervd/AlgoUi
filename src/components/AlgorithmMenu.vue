<template>
  <nav aria-label="Algorithm selection" class="w-56 p-4 pb-6 bg-slate-800 text-slate-100 flex flex-col gap-3">
    <h2 class="text-xs font-semibold tracking-wider uppercase text-slate-300">Algorithms</h2>
    <h3 class="text-[10px] font-semibold tracking-widest uppercase text-slate-400">Sorting</h3>
    <ul class="flex flex-col gap-1 text-sm">
      <li @click="select('bubble-sort')"
          class="px-2 py-1 rounded cursor-pointer hover:bg-slate-700/70 transition-colors select-none">
        Bubble Sort
      </li>
      <li @click="select('merge-sort')"
          class="px-2 py-1 rounded cursor-pointer hover:bg-slate-700/70 transition-colors select-none">
        Merge Sort
      </li>
      <li @click="select('quick-sort')"
          class="px-2 py-1 rounded cursor-pointer hover:bg-slate-700/70 transition-colors select-none">
        Quick Sort
      </li>
      <li @click="select('heap-sort')"
          class="px-2 py-1 rounded cursor-pointer hover:bg-slate-700/70 transition-colors select-none">
        Heap Sort
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { AlgorithmMeta } from '../Algorithms/models';
import { bubbleSortMeta } from '../Algorithms/bubbleSort';
import { mergeSortMeta } from '../Algorithms/mergeSort';
import { quickSortMeta } from '../Algorithms/quickSort';
import { heapSortMeta } from '../Algorithms/heapSort';

const algos: Record<string, AlgorithmMeta> = {
  'bubble-sort': bubbleSortMeta,
  'merge-sort': mergeSortMeta,
  'quick-sort': quickSortMeta,
  'heap-sort': heapSortMeta
};

const emit = defineEmits<{
  (e: 'select', meta: AlgorithmMeta): void;
}>();


function select(name: string) {
  emit('select', algos[name]);
}
</script>

<style scoped>
/* Tailwind utilities handle styling; keep empty block for scoped context if needed */
</style>
