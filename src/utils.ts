import { PythonRandom } from "psyflow-web";
import type { ReducedTrialRow } from "psyflow-web";

export function summarizeBlock(rows: ReducedTrialRow[], blockId: string): { accuracy: number } {
  const blockRows = rows.filter((row) => row.block_id === blockId && row.phase === "flanker_response");
  if (blockRows.length === 0) {
    return { accuracy: 0 };
  }
  const correctCount = blockRows.filter((row) => row.stimulus_hit === true).length;
  return {
    accuracy: correctCount / blockRows.length
  };
}

export function antConditions(n: number, labels: string[], blockIndex: number, seed: number) {
  if (new Set(labels).size !== 40 || labels.length !== 40 || ![40, 96].includes(n)) {
    throw new Error("Expected the 40-condition ANT design in a 40- or 96-trial block");
  }
  const trials: string[] = [];
  for (const label of labels) {
    const parts = label.split("_");
    const [flanker, position, direction] = parts.slice(-3);
    const cue = parts.slice(0, -3).join("_");
    let repeats = n === 96 ? 3 : 1;
    if (n === 96 && cue.startsWith("spatial_cue_")) {
      const valid = cue.endsWith(position);
      const extraValid = (blockIndex + Number(flanker === "congruent") +
        Number(position === "up") + Number(direction === "left")) % 2 === 0;
      repeats = valid === extraValid ? 2 : 1;
    }
    for (let i = 0; i < repeats; ++i) trials.push(label);
  }
  if (trials.length !== n) throw new Error("Inconsistent ANT allocation");
  return new PythonRandom(seed).shuffle(trials);
}
