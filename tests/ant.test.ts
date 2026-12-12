import { it, expect } from "vitest";
import { parsePsyflowConfig, StimBank, TaskSettings, TrialBuilder } from "psyflow-web";
import config from "../config/config.yaml?raw";
import { run_trial } from "../src/run_trial";
import { antConditions } from "../src/utils";

const parsed = parsePsyflowConfig(config);
const settings = TaskSettings.from_dict(parsed.task_config);
settings.triggers = parsed.trigger_config;
const stimBank = new StimBank(parsed.stim_config);
it("matches the desktop seeds and balances valid and invalid spatial cues", () => {
  const first = ["no_cue_incongruent_up_right","no_cue_congruent_up_right",
    "center_cue_incongruent_down_left","no_cue_incongruent_up_left"];
  settings.block_seed.forEach((seed,i) => {
    const trials = antConditions(96,settings.conditions,i,Number(seed));
    expect(trials[0]).toBe(first[i]);
    const spatial = trials.filter(s=>s.startsWith("spatial"));
    expect(spatial).toHaveLength(24);
    expect(spatial.filter(s=>s.split("_")[2]===s.split("_")[4])).toHaveLength(12);
  });
});
it("keeps cue time and target windows identical in all conditions", () => {
  for (const condition of settings.conditions) {
    const trial = new TrialBuilder({trial_id:1,trial_index:0,condition,block_id:"block_0"});
    const {units,trial_state} = run_trial(trial,condition,{settings,stimBank,block_id:"block_0",block_idx:0}).build();
    expect(units.map(u=>u.unit_label)).toEqual(["fixation","cue","stimulus","feedback","iti"]);
    expect(units[1].duration).toEqual(0.1);
    expect(units[2].response_cfg?.timeout_trigger).toBe(203);
    expect(trial_state.correct_key).toBe(condition.endsWith("left")?"f":"j");
  }
});
