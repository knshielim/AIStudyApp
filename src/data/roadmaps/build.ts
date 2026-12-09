import type { Resource, ResourceType, Roadmap, Stage, Topic } from '@/lib/schema';

/** Compact authoring helpers for bundled roadmaps. Ids, order and prerequisites are derived. */

export interface TopicSpec {
  title: string;
  skill: string;
  estMinutes: number;
  description: string;
  practice: string;
  resources: Resource[];
}

export interface StageSpec {
  title: string;
  description: string;
  /** 0-based indices of prerequisite stages. Defaults to the previous stage. */
  after?: number[];
  topics: TopicSpec[];
}

export type RoadmapMeta = Pick<Roadmap, 'id' | 'title' | 'description' | 'icon' | 'color'> & { category: string };

export const r = (title: string, url: string, type: ResourceType = 'docs'): Resource => ({ title, url, type });

export const t = (
  title: string,
  skill: string,
  estMinutes: number,
  description: string,
  practice: string,
  resources: Resource[],
): TopicSpec => ({ title, skill, estMinutes, description, practice, resources });

export function defineRoadmap(meta: RoadmapMeta, stages: StageSpec[]): Roadmap {
  const stageId = (i: number) => `${meta.id}-s${i + 1}`;
  return {
    ...meta,
    source: 'bundled',
    active: false,
    stages: stages.map((s, i): Stage => ({
      id: stageId(i),
      title: s.title,
      description: s.description,
      order: i,
      prerequisites: i === 0 ? [] : (s.after ?? [i - 1]).map(stageId),
      unlockThreshold: i === 0 ? 0 : 80,
      topics: s.topics.map(
        (tp, j): Topic => ({
          id: `${stageId(i)}-t${j + 1}`,
          title: tp.title,
          description: tp.description,
          estMinutes: tp.estMinutes,
          skill: tp.skill,
          status: 'todo',
          resources: tp.resources,
          practice: tp.practice,
        }),
      ),
    })),
  };
}
