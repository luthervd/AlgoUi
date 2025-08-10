import { AlgorithmMeta, VisitableAlgo } from "./models.js";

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

export function bubbleSort(input: number[], update: Function) {
  const a = [...input];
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
        update(a);
      }
    }
    if (!swappedInPass) {
      done = true;
    }
  }
}

export class SteppableBubbleSort implements VisitableAlgo<[]>
{
  run(data: []): void {
     
  }

}