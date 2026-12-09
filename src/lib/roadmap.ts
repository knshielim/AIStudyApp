import type { Roadmap, Stage, Topic } from './schema';
import { pct } from './utils';

export type StageState = 'completed' | 'in_progress' | 'available' | 'locked';
export type TopicView = Topic & { locked: boolean };

export function stageProgress(stage: Pick<Stage, 'topics'>) {
  const total = stage.topics.length;
  const done = stage.topics.filter((t) => t.status === 'done').length;
  return { done, total, percent: pct(done, total) };
}

/** A stage unlocks when every prerequisite has reached the stage's unlock threshold. */
export function isStageUnlocked(stage: Stage, roadmap: Pick<Roadmap, 'stages'>) {
  if (stage.prerequisites.length === 0) return true;
  return stage.prerequisites.every((pid) => {
    const pre = roadmap.stages.find((s) => s.id === pid);
    if (!pre) return true; // dangling prerequisite never blocks
    return stageProgress(pre).percent >= stage.unlockThreshold;
  });
}

export function stageState(stage: Stage, roadmap: Pick<Roadmap, 'stages'>): StageState {
  const { done, total } = stageProgress(stage);
  if (total > 0 && done === total) return 'completed';
  const unlocked = isStageUnlocked(stage, roadmap);
  if (!unlocked && done === 0 && !stage.topics.some((t) => t.status === 'in_progress')) return 'locked';
  if (done > 0 || stage.topics.some((t) => t.status === 'in_progress')) return 'in_progress';
  return 'available';
}

export function sortedStages(roadmap: Pick<Roadmap, 'stages'>) {
  return [...roadmap.stages].sort((a, b) => a.order - b.order);
}

export function roadmapProgress(roadmap: Pick<Roadmap, 'stages'>) {
  const topics = roadmap.stages.flatMap((s) => s.topics);
  const done = topics.filter((t) => t.status === 'done');
  const totalMin = topics.reduce((a, t) => a + t.estMinutes, 0);
  const doneMin = done.reduce((a, t) => a + t.estMinutes, 0);
  const stagesDone = roadmap.stages.filter((s) => s.topics.length > 0 && s.topics.every((t) => t.status === 'done')).length;
  return {
    topicsDone: done.length,
    topicsTotal: topics.length,
    percent: pct(done.length, topics.length),
    minutesLeft: totalMin - doneMin,
    stagesDone,
    stagesTotal: roadmap.stages.length,
  };
}

/** Next topic to study: in-progress first, then the first open topic in the earliest unlocked stage. */
export function nextTopics(roadmap: Roadmap, limit = 3): { topic: Topic; stage: Stage }[] {
  const out: { topic: Topic; stage: Stage }[] = [];
  const stages = sortedStages(roadmap).filter((s) => isStageUnlocked(s, roadmap));
  for (const stage of stages)
    for (const topic of stage.topics) if (topic.status === 'in_progress') out.push({ topic, stage });
  for (const stage of stages)
    for (const topic of stage.topics)
      if (topic.status === 'todo' && out.length < limit) out.push({ topic, stage });
  return out.slice(0, limit);
}

export function findTopic(roadmaps: Roadmap[], topicId: string) {
  for (const roadmap of roadmaps)
    for (const stage of roadmap.stages)
      for (const topic of stage.topics) if (topic.id === topicId) return { roadmap, stage, topic };
  return undefined;
}

/** Returns true if adding prerequisite `pre` to `stageId` would create a cycle. */
export function wouldCreateCycle(roadmap: Pick<Roadmap, 'stages'>, stageId: string, pre: string) {
  if (stageId === pre) return true;
  const byId = new Map(roadmap.stages.map((s) => [s.id, s]));
  const stack = [pre];
  const seen = new Set<string>();
  while (stack.length) {
    const cur = stack.pop()!;
    if (cur === stageId) return true;
    if (seen.has(cur)) continue;
    seen.add(cur);
    stack.push(...(byId.get(cur)?.prerequisites ?? []));
  }
  return false;
}

/** Skill progress across roadmaps, weighted by estimated minutes. */
export function skillProgress(roadmaps: Roadmap[]) {
  const map = new Map<string, { done: number; total: number }>();
  for (const r of roadmaps.filter((r) => r.active))
    for (const s of r.stages)
      for (const t of s.topics) {
        const key = t.skill ?? r.title;
        const cur = map.get(key) ?? { done: 0, total: 0 };
        cur.total += t.estMinutes;
        if (t.status === 'done') cur.done += t.estMinutes;
        map.set(key, cur);
      }
  return Array.from(map.entries())
    .map(([skill, v]) => ({ skill, percent: pct(v.done, v.total), doneMinutes: v.done, totalMinutes: v.total }))
    .sort((a, b) => b.percent - a.percent || b.totalMinutes - a.totalMinutes);
}
