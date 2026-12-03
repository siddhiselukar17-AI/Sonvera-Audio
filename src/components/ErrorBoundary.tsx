import { Component, type ReactNode } from 'react';
import { ErrorState } from './ui/ErrorState';

export class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { error: Error | null; key?: string }> {
  state = { error: null as Error | null, key: this.props.resetKey };
  static getDerivedStateFromError(error: Error) { return { error }; }
  static getDerivedStateFromProps(p: { resetKey?: string }, s: { error: Error | null; key?: string }) {
    return p.resetKey !== s.key ? { error: null, key: p.resetKey } : null;
  }
  render() {
    if (this.state.error) return <ErrorState title="This page hit a problem" message="Please try again, or go back to the home page." onRetry={() => this.setState({ error: null })} />;
    return this.props.children;
  }
}
