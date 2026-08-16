import { Component, type ReactNode } from "react";

interface State {
  hasError: boolean;
}

export class WebGLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (import.meta.env.DEV) {
      console.error("[WebGLBoundary]", error);
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}