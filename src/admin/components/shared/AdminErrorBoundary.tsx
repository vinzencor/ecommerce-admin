import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCcw, Home, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
  showDetails: boolean
}

class AdminErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    showDetails: false,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null, showDetails: false }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
    this.setState({ errorInfo })
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null, showDetails: false })
    window.location.reload()
  }

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null, showDetails: false })
    window.location.href = '/admin'
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#f8f9fa] relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />

          <div className="max-w-2xl w-full relative z-10 animate-in fade-in zoom-in duration-500">
            <div className="bg-white/80 backdrop-blur-2xl border border-white/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[40px] overflow-hidden">
              <div className="p-8 md:p-12 text-center">
                <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner border border-red-100/50">
                  <AlertTriangle className="w-10 h-10 text-red-500" />
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
                  Oops! Something went wrong
                </h1>
                <p className="text-lg text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
                  The dashboard encountered an unexpected error. Don't worry, your data is safe.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                  <Button
                    onClick={this.handleReset}
                    className="h-14 px-8 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold shadow-lg shadow-gray-200 transition-all active:scale-95 flex items-center gap-2 group w-full sm:w-auto"
                  >
                    <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                    Refresh Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    onClick={this.handleGoHome}
                    className="h-14 px-8 border-gray-200 hover:bg-white hover:border-gray-900 rounded-2xl font-bold text-gray-700 transition-all active:scale-95 flex items-center gap-2 w-full sm:w-auto"
                  >
                    <Home className="w-5 h-5" />
                    Go to Home
                  </Button>
                </div>

                {/* Developer Details Section */}
                <div className="mt-4 border-t border-gray-100 pt-6">
                  <button
                    onClick={() => this.setState({ showDetails: !this.state.showDetails })}
                    className="flex items-center gap-2 mx-auto text-sm font-medium text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {this.state.showDetails ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide technical details
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show technical details
                      </>
                    )}
                  </button>

                  {this.state.showDetails && (
                    <div className="mt-4 text-left bg-gray-50/80 rounded-2xl p-6 border border-gray-100 animate-in slide-in-from-top-4 duration-300">
                      <p className="font-mono text-sm text-red-600 font-semibold mb-2 truncate">
                        {this.state.error?.toString()}
                      </p>
                      <pre className="font-mono text-[11px] text-gray-500 overflow-auto max-h-48 leading-relaxed scrollbar-thin scrollbar-thumb-gray-200">
                        {this.state.errorInfo?.componentStack}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="text-center mt-8 text-sm font-medium text-gray-400">
              Need help? Contact your administrator.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default AdminErrorBoundary
