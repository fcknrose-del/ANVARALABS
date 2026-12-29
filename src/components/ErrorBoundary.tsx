import { Component, ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 rounded-2xl bg-[#111114] border border-white/10 text-center space-y-3">
          <p className="font-display text-base font-bold text-white">
            Bagian ini mengalami kendala saat dimuat
          </p>
          <p className="text-xs text-zinc-400">
            Silakan muat ulang halaman atau coba beberapa saat lagi.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="h-9 px-4 rounded-lg border border-white/15 text-xs font-medium text-white hover:bg-white/[0.06] transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
