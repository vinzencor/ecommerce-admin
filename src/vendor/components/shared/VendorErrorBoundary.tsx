import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle, RotateCcw, Home } from 'lucide-react'

interface Props {
  children?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

class VendorErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: undefined,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  private handleReset = () => {
    window.location.href = '/vendor'
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl border border-rose-100 p-8 text-center space-y-6 shadow-xl shadow-rose-500/5">
            <div className="w-20 h-20 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto animate-pulse">
              <AlertCircle size={40} />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Oops! Something went wrong
              </h1>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                We've encountered an unexpected error. Don't worry, your data is safe.
              </p>
            </div>

            {import.meta.env.DEV && this.state.error && (
              <div className="p-4 bg-slate-50 rounded-2xl text-left overflow-auto max-h-40">
                <p className="text-[10px] font-mono text-rose-600 leading-tight">
                  {this.state.error.toString()}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pt-2">
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
                className="rounded-xl border-slate-200 font-bold flex items-center gap-2 h-12"
              >
                <RotateCcw size={18} />
                Retry
              </Button>
              <Button
                onClick={this.handleReset}
                className="bg-slate-900 hover:bg-black text-white rounded-xl font-bold flex items-center gap-2 h-12"
              >
                <Home size={18} />
                Dashboard
              </Button>
            </div>

            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">
              Need help? Contact support.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default VendorErrorBoundary
