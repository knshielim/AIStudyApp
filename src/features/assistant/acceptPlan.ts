import { toast } from '@/components/ui/toast';
import { formatMinutes } from '@/lib/date';
import { uid } from '@/lib/id';
import type { PlanItem } from '@/lib/schema';
import { restoreChanged, snapshot, useStore } from '@/store';
import { celebrate } from '@/lib/celebrate';

export function acceptPlan(items: PlanItem[]) {
  if (!items.length) return;
  const before = snapshot();
  useStore.getState().addMany('plan', items.map((i) => ({ ...i, id: uid('plan') })));
  const total = items.reduce((a, b) => a + b.minutes, 0);
  toast({ tone: 'celebrate', title: `Plan added: ${items.length} sessions, ${formatMinutes(total)}`, description: 'Find them on your calendar and in Today’s Plan.', action: { label: 'Undo', onClick: () => restoreChanged(before) } });
  celebrate('small');
}
