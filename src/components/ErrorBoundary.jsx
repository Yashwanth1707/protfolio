import { Component } from 'react'

/**
 * Root recovery boundary so unexpected runtime errors show a clean reload screen
 * instead of a blank page.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen w-full bg-black text-slate-100 flex items-center justify-center px-6">
          <div className="max-w-md w-full rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-xl p-8 text-center shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
            <p className="font-mono text-xs text-sky-400 mb-3">
              Something went wrong
            </p>
            <h1 className="font-display text-2xl font-semibold text-white tracking-tight mb-3">
              Unable to load this view
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Please reload the page to try again. If the issue persists, reach out directly at{' '}
              <a
                href="mailto:Yashwanthgunam@gmail.com"
                className="text-sky-300 hover:text-sky-200 underline underline-offset-4"
              >
                Yashwanthgunam@gmail.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#2563EB] px-6 text-sm font-semibold text-white hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Reload page
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
