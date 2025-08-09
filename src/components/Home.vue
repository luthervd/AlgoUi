<template>
  <div class="home">
    <h2>{{ bubbleSort.name }}</h2>
    <p class="lead">{{ bubbleSort.tagline }}</p>
    <p>{{ bubbleSort.description }}</p>
    <ul class="big-o">
      <li><strong>Best Time:</strong> {{ bubbleSort.complexity.best }}</li>
      <li><strong>Average Time:</strong> {{ bubbleSort.complexity.average }}</li>
      <li><strong>Worst Time:</strong> {{ bubbleSort.complexity.worst }}</li>
      <li><strong>Space:</strong> {{ bubbleSort.complexity.space }}</li>
      <li><strong>Stable:</strong> {{ bubbleSort.complexity.stable ? 'Yes' : 'No' }}</li>
      <li><strong>Adaptive:</strong> {{ bubbleSort.complexity.adaptive ? 'Yes' : 'No' }}</li>
    </ul>

    <BubbleSortVisualizer class="viz" />
  </div>
</template>

<script setup lang="ts">
import { bubbleSortMeta as bubbleSort } from '../Algorithms/bubbleSort';
import BubbleSortVisualizer from './BubbleSortVisualizer.vue';
</script>

<style scoped>
.home { padding: .5rem 0; max-width: 760px; }
h2 { margin: 0 0 .5rem; font-size: 1.6rem; }
.lead { margin:0 0 .75rem; color:#555; font-size:.9rem; letter-spacing:.25px; }
p { margin: 0 0 1rem; line-height:1.5; }
.big-o { list-style: none; padding:0; margin:0 0 1.25rem; display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:.4rem .9rem; font-size:.8rem; }
.big-o li { background:#f5f5f5; padding:.4rem .55rem; border-radius:4px; }
strong { font-weight:600; }
.viz { margin-top:1.25rem; }
</style>
