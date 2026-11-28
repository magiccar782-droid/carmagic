import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let message = error.message || 'Unexpected application error';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string; path?: string };
      if (parsed && parsed.error) {
        message = parsed.error;
      }
    } catch {
      // Standard error message
    }
    return { hasError: true, errorMessage: message };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('CarMagic ErrorBoundary caught:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0D10] text-[#FFFFFF] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#1A1E24] border border-[#292E36] rounded-2xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#E32636]/15 border border-[#E32636]/30 flex items-center justify-center text-[#E32636] mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="font-display text-lg font-bold text-[#FFFFFF]">CarMagic</h1>
            <p className="text-xs sm:text-sm text-[#A5AAB2] leading-relaxed break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#E32636] hover:bg-[#C61D2C] rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reload</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
