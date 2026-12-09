import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Copy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Illustration } from '@/components/ui/empty-state';

interface State {
  error?: Error;
  copied?: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, State> {
  state: State = {};
  static getDerivedStateFromError(error: Error): State {
    return { error };
  }
  componentDidCatch(_error: Error, info: ErrorInfo) {
    (this as unknown as { info?: ErrorInfo }).info = info;
  }
  componentDidUpdate(prev: { resetKey?: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: undefined });
  }
  render() {
    const { error, copied } = this.state;
    if (!error) return this.props.children;
    const details = `${error.name}: ${error.message}\n\n${error.stack ?? ''}\n\nURL: ${location.href}\nUA: ${navigator.userAgent}`;
    return (
      <div role="alert" className="card mx-auto my-10 max-w-lg p-8 text-center">
        <Illustration kind="cairn" className="mx-auto" />
        <h2 className="mt-4 text-xl font-bold">This page tripped over a stone</h2>
        <p className="mt-2 text-sm text-fg-muted">
          Something unexpected happened while rendering. Your data is safe — it lives on this device. Try again, or copy the details if you want to report it.
        </p>
        <pre className="mt-4 max-h-32 overflow-auto rounded-lg bg-surface-2 p-3 text-left text-xs text-fg-muted">{error.message}</pre>
        <div className="mt-5 flex justify-center gap-2">
          <Button variant="secondary" onClick={() => navigator.clipboard?.writeText(details).then(() => this.setState({ copied: true }))}>
            <Copy /> {copied ? 'Copied!' : 'Copy error details'}
          </Button>
          <Button onClick={() => this.setState({ error: undefined })}>
            <RotateCcw /> Try again
          </Button>
        </div>
      </div>
    );
  }
}
