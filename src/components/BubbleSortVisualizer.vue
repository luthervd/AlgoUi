<template>
  <div class="bs-card">
    <header class="card-head">
      <h3>Visualization (SVG Circles)</h3>
      <div class="controls">
        <button @click="randomize" :disabled="isPlaying">Randomize</button>
        <button @click="reset" :disabled="isPlaying || steps.length === 0">Reset</button>
        <button @click="step" :disabled="isPlaying || isDone">Step</button>
        <button v-if="!isPlaying" @click="play" :disabled="isDone">Play</button>
        <button v-else class="warn" @click="pause">Pause</button>
        <span class="status" :class="{ done: isDone }">{{ statusText }}</span>
      </div>
    </header>

    <div class="svg-wrapper">
      <svg :viewBox="viewBox" class="chart" role="img" aria-label="Bubble sort array visualization (circles)">
        <title>Bubble Sort Steps</title>
        <g v-for="(n,i) in currentArray" :key="i">
          <circle
            :cx="circleX(i)"
            :cy="circleY"
            :r="nodeRadius"
            :class="['node', nodeClass(i)]"
          />
          <text
            :x="circleX(i)"
            :y="circleY"
            class="node-label"
          >{{ n }}</text>
        </g>
      </svg>
    </div>

    <footer class="log" v-if="lastStep">
      <p>
        Pass <strong>{{ lastStep.pass + 1 }}</strong>
        <span v-if="!isDone"> | Comparing index <strong>{{ lastStep.i }}</strong> with <strong>{{ lastStep.i + 1 }}</strong></span>
        <span v-if="lastStep.swapped"> | Swap performed</span>
        <span v-if="isDone"> | Sorted</span>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue';
import { bubbleSortWithSteps, BubbleSortStep } from '../Algorithms/bubbleSort';

const size = 12;
const source = ref<number[]>(randomArray(size));
const steps = ref<BubbleSortStep[]>([]);
const stepIndex = ref(0);
const isPlaying = ref(false);
const timer = ref<number | null>(null);
const INTERVAL_MS = 800; // fixed slowest speed

function randomArray(len: number) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 90) + 10);
}

function buildSteps() {
  steps.value = bubbleSortWithSteps(source.value);
  stepIndex.value = 0;
}

function randomize() {
  pause();
  source.value = randomArray(size);
  buildSteps();
}

function reset() {
  pause();
  stepIndex.value = 0;
}

function step() {
  if (isDone.value) return;
  stepIndex.value++;
  if (stepIndex.value >= steps.value.length - 1) stepIndex.value = steps.value.length - 1;
}

function play() {
  if (isDone.value) return;
  isPlaying.value = true;
  timer.value = window.setInterval(() => {
    step();
    if (isDone.value) pause();
  }, INTERVAL_MS);
}
function pause() {
  isPlaying.value = false;
  if (timer.value) {
    clearInterval(timer.value);
    timer.value = null;
  }
}

onBeforeUnmount(pause);

// Initialize
buildSteps();

const lastStep = computed(() => steps.value[stepIndex.value]);
const currentArray = computed(() => lastStep.value?.array || source.value);
const isDone = computed(() => lastStep.value?.done ?? false);

const statusText = computed(() => {
  if (!lastStep.value) return 'Ready';
  return isDone.value ? 'Done' : `Step ${stepIndex.value + 1}/${steps.value.length}`;
});

// Updated SVG layout: maximize circle diameter horizontally & vertically
const viewBoxWidth = 600;
const viewBoxHeight = 200;
const viewBox = `0 0 ${viewBoxWidth} ${viewBoxHeight}`;
const circleY = viewBoxHeight / 2;
const textDy = 0; // No offset, align to circle center
const spacing = computed(() => viewBoxWidth / currentArray.value.length);
const nodeRadius = computed(() => {
  // Radius is 45% of spacing, but never exceeds 40% of SVG height
  const rHoriz = spacing.value * 0.45;
  const rVert = viewBoxHeight * 0.4;
  return Math.min(rHoriz, rVert);
});
function circleX(i: number) { return spacing.value * i + spacing.value / 2; }

function nodeClass(i: number) {
  const s = lastStep.value;
  if (!s) return '';
  if (s.done) return 'sorted';
  if (i === s.i || i === s.i + 1) return s.swapped ? 'active swapped' : 'active';
  if (i >= currentArray.value.length - (s.pass + 1)) return 'fixed';
  return '';
}
</script>

<style scoped>
.bs-card { border:1px solid #e2e2e2; border-radius:8px; background:#fff; overflow:hidden; display:flex; flex-direction:column; }
.card-head { padding: .75rem 1rem .5rem; border-bottom:1px solid #e5e5e5; }
.card-head h3 { margin:0 0 .6rem; font-size:1.05rem; letter-spacing:.5px; }
.controls { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }
button { cursor:pointer; padding:.45rem .75rem; border:1px solid #ccc; background:#f9f9f9; border-radius:4px; font-size:.7rem; font-weight:500; letter-spacing:.5px; }
button:hover:not(:disabled) { background:#eee; }
button:disabled { opacity:.5; cursor:not-allowed; }
button.warn { background:#e67e22; color:#fff; border-color:#e67e22; }
.status { font-size:.65rem; background:#f1f1f1; padding:.35rem .55rem; border-radius:4px; }
.status.done { background:#42b883; color:#fff; }
.svg-wrapper { width:100%; height:260px; border-top:1px solid #e5e5e5; border-bottom:1px solid #e5e5e5; background:linear-gradient(#fafafa,#f0f0f0); padding:.5rem .75rem; }
.chart { width:100%; height:100%; }
.node { fill:#6aa9ff; transition: fill .25s ease; stroke:#1c4b6e; stroke-width:.3; }
.node.active { fill:#ffb347; }
.node.active.swapped { fill:#ff6b6b; }
.node.fixed { fill:#9bd67d; }
.node.sorted { fill:#42b883; }
.node-label { font-size:18px; text-anchor:middle; fill:#fff; font-weight:600; alignment-baseline:middle; dominant-baseline:middle; }
.log { padding:.6rem .9rem; font-size:.7rem; background:#fff; }
</style>
