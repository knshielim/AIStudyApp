import { RoadmapSchema } from '@/lib/schema';
import { bundledRoadmaps, getBundledRoadmap } from './index';

const EXPECTED_IDS = [
  'frontend-react',
  'backend-node',
  'mobile-flutter',
  'android-kotlin',
  'cloud-fundamentals',
  'data-ai-python',
  'dsa-interview',
  'uiux-basics',
];

describe('bundled roadmaps', () => {
  it('has the expected roadmaps in order', () => {
    expect(bundledRoadmaps.map((r) => r.id)).toEqual(EXPECTED_IDS);
    expect(getBundledRoadmap('dsa-interview')?.title).toBe('DSA & Interview Prep');
    expect(getBundledRoadmap('nope')).toBeUndefined();
  });

  it.each(bundledRoadmaps.map((r) => [r.id, r] as const))('%s parses with RoadmapSchema', (_id, roadmap) => {
    const parsed = RoadmapSchema.parse(roadmap);
    expect(parsed).toEqual(roadmap);
    expect(roadmap.source).toBe('bundled');
    expect(roadmap.active).toBe(false);
  });

  it.each(bundledRoadmaps.map((r) => [r.id, r] as const))('%s has 6–12 stages with 3–8 topics', (_id, roadmap) => {
    expect(roadmap.stages.length).toBeGreaterThanOrEqual(6);
    expect(roadmap.stages.length).toBeLessThanOrEqual(12);
    for (const stage of roadmap.stages) {
      expect(stage.topics.length, stage.id).toBeGreaterThanOrEqual(3);
      expect(stage.topics.length, stage.id).toBeLessThanOrEqual(8);
    }
  });

  it('uses globally unique ids', () => {
    const ids = bundledRoadmaps.flatMap((r) => [r.id, ...r.stages.flatMap((s) => [s.id, ...s.topics.map((t) => t.id)])]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only references existing earlier stages as prerequisites', () => {
    for (const roadmap of bundledRoadmaps) {
      roadmap.stages.forEach((stage, i) => {
        expect(stage.order).toBe(i);
        const earlier = new Set(roadmap.stages.slice(0, i).map((s) => s.id));
        if (i === 0) expect(stage.prerequisites).toEqual([]);
        for (const p of stage.prerequisites) expect(earlier.has(p), `${stage.id} -> ${p}`).toBe(true);
      });
    }
  });

  it('uses https resource URLs', () => {
    for (const roadmap of bundledRoadmaps)
      for (const stage of roadmap.stages)
        for (const topic of stage.topics) {
          expect(topic.resources.length, topic.id).toBeGreaterThanOrEqual(1);
          expect(topic.resources.length, topic.id).toBeLessThanOrEqual(3);
          for (const res of topic.resources) expect(res.url.startsWith('https://'), res.url).toBe(true);
        }
  });

  it('frontend-react starts with the core stages', () => {
    const fe = getBundledRoadmap('frontend-react')!;
    expect(fe.stages.slice(0, 5).map((s) => s.title)).toEqual([
      'HTML & CSS Basics',
      'JavaScript Fundamentals',
      'React Basics',
      'React Projects',
      'Advanced Topics',
    ]);
    const titles = fe.stages.flatMap((s) => s.topics.map((t) => t.title));
    for (const t of ['React Components', 'JavaScript ES6+', 'JavaScript Array Methods', 'React State Management'])
      expect(titles).toContain(t);
  });
});
