import { diffDays } from '../date';
import { goalProgress } from '../goals';
import { nextLesson } from '../progress';
import { nextTopics, skillProgress } from '../roadmap';
import type { AppData, Resource } from '../schema';
import { isDue } from '../sm2';

export interface Recommendation {
  id: string;
  kind: 'topic' | 'lesson' | 'cards' | 'project' | 'resource';
  title: string;
  description: string;
  minutes: number;
  score: number;
  reason: string;
  skill?: string;
  icon: string;
  roadmapId?: string;
  topicId?: string;
  courseId?: string;
  lessonId?: string;
  resource?: Resource;
}

const skillIcon = (skill?: string) => {
  const s = (skill ?? '').toLowerCase();
  if (s.includes('react')) return 'atom';
  if (s.includes('javascript') || s.includes('typescript')) return 'braces';
  if (s.includes('html') || s.includes('css')) return 'code';
  if (s.includes('flutter') || s.includes('dart') || s.includes('android') || s.includes('kotlin')) return 'smartphone';
  if (s.includes('cloud') || s.includes('docker') || s.includes('devops')) return 'cloud';
  if (s.includes('ml') || s.includes('python') || s.includes('data')) return 'brain';
  if (s.includes('algorithm') || s.includes('structure')) return 'binary';
  if (s.includes('ux') || s.includes('ui') || s.includes('figma')) return 'palette';
  return 'book-open';
};
export { skillIcon };

/**
 * Rank what to do next given the time available right now.
 * Score = base relevance + goal urgency + weak-skill boost − time-fit penalty.
 */
export function recommend(data: Pick<AppData, 'roadmaps' | 'courses' | 'cards' | 'goals' | 'sessions' | 'projects'>, today: string, availableMinutes = 60, limit = 6): Recommendation[] {
  const out: Recommendation[] = [];
  const skills = new Map(skillProgress(data.roadmaps).map((s) => [s.skill, s.percent]));
  const goals = data.goals.map((g) => ({ g, p: goalProgress(g, data, today) })).filter((x) => x.p.status !== 'completed');
  const fit = (min: number) => (min <= availableMinutes ? 10 - Math.abs(availableMinutes - min) / 12 : -((min - availableMinutes) / 6));

  for (const r of data.roadmaps.filter((r) => r.active)) {
    nextTopics(r, 4).forEach(({ topic, stage }, i) => {
      const goal = goals.find(({ g }) => g.links?.roadmapId === r.id && (!g.links.stageIds?.length || g.links.stageIds.includes(stage.id)));
      const weak = topic.skill ? (100 - (skills.get(topic.skill) ?? 50)) / 10 : 3;
      const minutes = Math.min(topic.estMinutes, 90);
      out.push({
        id: `topic:${topic.id}`,
        kind: 'topic',
        title: topic.title,
        description: topic.description ?? `Part of ${stage.title}`,
        minutes,
        score: 50 - i * 6 + (topic.status === 'in_progress' ? 8 : 0) + (goal ? 12 + (goal.p.status === 'behind' ? 8 : 0) : 0) + weak + fit(minutes),
        reason: goal ? `Moves “${goal.g.title}” forward` : topic.status === 'in_progress' ? 'You already started this one' : `Next up in ${stage.title}`,
        skill: topic.skill,
        icon: skillIcon(topic.skill),
        roadmapId: r.id,
        topicId: topic.id,
        resource: topic.resources[0],
      });
      if (topic.practice && i === 0) {
        out.push({
          id: `practice:${topic.id}`,
          kind: 'project',
          title: topic.practice.length > 48 ? `Build: ${topic.title} exercise` : topic.practice.replace(/\.$/, ''),
          description: topic.practice,
          minutes: 45,
          score: 38 + fit(45) + weak,
          reason: 'Hands-on practice for your current topic',
          skill: topic.skill,
          icon: 'code',
          roadmapId: r.id,
          topicId: topic.id,
        });
      }
    });
  }

  for (const c of data.courses.filter((c) => c.status === 'active')) {
    const next = nextLesson(c);
    if (!next) continue;
    const urgency = c.deadline ? Math.max(0, 20 - diffDays(c.deadline, today) / 2) : 0;
    out.push({
      id: `lesson:${next.lesson.id}`,
      kind: 'lesson',
      title: next.lesson.title,
      description: `${c.title} · ${next.module.title}`,
      minutes: next.lesson.minutes,
      score: 40 + urgency + fit(next.lesson.minutes),
      reason: c.deadline ? `Course deadline ${c.deadline}` : 'Next lesson in an active course',
      skill: c.skill,
      icon: c.icon,
      courseId: c.id,
      lessonId: next.lesson.id,
    });
  }

  const due = data.cards.filter((c) => isDue(c, today)).length;
  if (due > 0) {
    const minutes = Math.max(5, Math.round(due * 0.8));
    out.push({ id: 'cards', kind: 'cards', title: `Review ${due} due flashcard${due > 1 ? 's' : ''}`, description: 'Quick spaced-repetition session', minutes, score: 45 + Math.min(15, due) + fit(minutes), reason: 'Due today — reviewing now keeps intervals growing', icon: 'layers' });
  }

  return out.sort((a, b) => b.score - a.score).slice(0, limit);
}
