import { create } from 'zustand';
import { Button } from './button';
import { Dialog, DialogContent } from './dialog';

interface ConfirmOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  danger?: boolean;
}
interface ConfirmState {
  open: boolean;
  opts: ConfirmOptions;
  resolve?: (v: boolean) => void;
}
const useConfirm = create<ConfirmState>(() => ({ open: false, opts: { title: '' } }));

export function confirm(opts: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => useConfirm.setState({ open: true, opts, resolve }));
}

export function ConfirmHost() {
  const { open, opts, resolve } = useConfirm();
  const close = (v: boolean) => {
    resolve?.(v);
    useConfirm.setState({ open: false, resolve: undefined });
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && close(false)}>
      <DialogContent
        size="sm"
        title={opts.title}
        description={opts.description}
        footer={
          <>
            <Button variant="secondary" onClick={() => close(false)}>Cancel</Button>
            <Button variant={opts.danger ? 'danger' : 'primary'} onClick={() => close(true)} autoFocus>
              {opts.confirmLabel ?? 'Confirm'}
            </Button>
          </>
        }
      />
    </Dialog>
  );
}
