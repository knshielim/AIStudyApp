import { Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { StageState } from '@/lib/roadmap';

export const stageLabel: Record<StageState, string> = { completed: 'Completed', in_progress: 'In Progress', available: 'Up next', locked: 'Locked' };

export function StageBadge({ state }: { state: StageState }) {
  if (state === 'completed') return <Badge tone="success">Completed</Badge>;
  if (state === 'in_progress') return <Badge tone="info">In Progress</Badge>;
  if (state === 'available') return <Badge tone="primary">Up next</Badge>;
  return (
    <Badge tone="neutral">
      <Lock aria-hidden /> Locked
    </Badge>
  );
}
