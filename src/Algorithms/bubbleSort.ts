// Central definitions for algorithm metadata & Bubble Sort
// (Copied from Home.vue; original code left intact there as requested.)

export interface AlgorithmComplexity {
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
  adaptive: boolean;
}

export interface AlgorithmMeta {
  id: string;
  name: string;
  tagline: string;
  description: string;
  complexity: AlgorithmComplexity;
}

export const bubbleSortMeta: AlgorithmMeta = {
  id: 'bubble-sort',
  name: 'Bubble Sort',
  tagline: 'Introductory description and complexity summary.',
  description:
    'Bubble Sort repeatedly steps through the list, compares adjacent elements and swaps them if they are out of order. Each full pass pushes ("bubbles") the largest remaining element toward the end. A key optimization stops early if a pass makes no swaps.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1) auxiliary',
    stable: true,
    adaptive: true
  }
};

// Simple bubble sort implementation producing steps (useful for future visualization)
export interface BubbleSortStep<T = number> {
  pass: number;
  i: number; // comparison index
  swapped: boolean;
  array: T[];
  done: boolean;
}

export function bubbleSortWithSteps(input: number[]): BubbleSortStep[] {
  const a = [...input];
  const steps: BubbleSortStep[] = [];
  let n = a.length;
  let done = false;
  for (let pass = 0; pass < n && !done; pass++) {
    let swappedInPass = false;
    for (let i = 0; i < n - pass - 1; i++) {
      let swapped = false;
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
        swappedInPass = true;
      }
      steps.push({ pass, i, swapped, array: [...a], done: false });
    }
    if (!swappedInPass) {
      done = true;
      steps.push({ pass, i: n - pass - 2, swapped: false, array: [...a], done: true });
    }
  }
  // Ensure final marked step
  if (!steps.length || !steps[steps.length - 1].done) {
    steps.push({ pass: steps.length ? steps[steps.length - 1].pass : 0, i: -1, swapped: false, array: [...a], done: true });
  }
  return steps;
}

export default {
  meta: bubbleSortMeta,
  sortWithSteps: bubbleSortWithSteps
};
