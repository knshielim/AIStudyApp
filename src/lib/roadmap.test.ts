import { findTopic, isStageUnlocked, nextTopics, roadmapProgress, skillProgress, stageState, wouldCreateCycle } from './roadmap';
import type { Roadmap, Stage, Topic } from './schema';

const topic = (id: string, status: Topic['status'] = 'todo', skill = 'JS'): Topic => ({ id, title: id, estMinutes: 30, resources: [], status, skill });
const stage = (id: string, order: number, topics: Topic[], prerequisites: string[] = [], unlockThreshold = 100): Stage => ({ id, title: id, order, topics, prerequisites, unlockThreshold });

const make = (stages: Stage[]): Roadmap => ({ id: 'r', title: 'R', description: '', icon: 'map', color: '#000', source: 'custom', active: true, stages });

describe('roadmap logic', () => {
  it('unlocks a stage when prerequisites reach the threshold', () => {
    const s1 = stage('s1', 0, [topic('a', 'done'), topic('b', 'done'), topic('c'), topic('d')]);
    const s2 = stage('s2', 1, [topic('e')], ['s1'], 50);
    const s3 = stage('s3', 2, [topic('f')], ['s1'], 75);
    const r = make([s1, s2, s3]);
    expect(isStageUnlocked(s2, r)).toBe(true);
    expect(isStageUnlocked(s3, r)).toBe(false);
    expect(stageState(s3, r)).toBe('locked');
    expect(stageState(s2, r)).toBe('available');
    expect(stageState(s1, r)).toBe('in_progress');
  });

  it('treats a fully done stage as completed and ignores dangling prerequisites', () => {
    const s1 = stage('s1', 0, [topic('a', 'done')], ['ghost']);
    const r = make([s1]);
    expect(isStageUnlocked(s1, r)).toBe(true);
    expect(stageState(s1, r)).toBe('completed');
  });

  it('computes progress', () => {
    const r = make([stage('s1', 0, [topic('a', 'done'), topic('b')]), stage('s2', 1, [topic('c', 'done')])]);
    expect(roadmapProgress(r)).toMatchObject({ topicsDone: 2, topicsTotal: 3, percent: 67, stagesDone: 1, minutesLeft: 30 });
  });

  it('suggests in-progress topics first, then unlocked todo topics', () => {
    const r = make([
      stage('s1', 0, [topic('a', 'done'), topic('b'), topic('c', 'in_progress')]),
      stage('s2', 1, [topic('d')], ['s1'], 100),
    ]);
    expect(nextTopics(r).map((x) => x.topic.id)).toEqual(['c', 'b']);
  });

  it('finds topics across roadmaps', () => {
    const r = make([stage('s1', 0, [topic('a')])]);
    expect(findTopic([r], 'a')?.stage.id).toBe('s1');
    expect(findTopic([r], 'zzz')).toBeUndefined();
  });

  it('detects prerequisite cycles', () => {
    const r = make([stage('s1', 0, []), stage('s2', 1, [], ['s1']), stage('s3', 2, [], ['s2'])]);
    expect(wouldCreateCycle(r, 's1', 's3')).toBe(true);
    expect(wouldCreateCycle(r, 's3', 's1')).toBe(false);
    expect(wouldCreateCycle(r, 's1', 's1')).toBe(true);
  });

  it('rolls up skill progress weighted by minutes', () => {
    const r = make([stage('s1', 0, [topic('a', 'done', 'HTML'), topic('b', 'todo', 'CSS'), topic('c', 'done', 'CSS')])]);
    const skills = skillProgress([r]);
    expect(skills[0]).toMatchObject({ skill: 'HTML', percent: 100 });
    expect(skills.find((s) => s.skill === 'CSS')?.percent).toBe(50);
    expect(skillProgress([{ ...r, active: false }])).toEqual([]);
  });
});
