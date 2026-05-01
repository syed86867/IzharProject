import React from 'react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            padding: 24,
            background: '#0f172a',
            color: '#f1f5f9',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <h1 style={{ fontSize: '1.25rem', marginBottom: 12 }}>Something went wrong</h1>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontSize: '0.85rem',
              background: '#1e293b',
              padding: 16,
              borderRadius: 8,
              color: '#fda4af',
            }}
          >
            {String(this.state.error?.message || this.state.error)}
          </pre>
          <p style={{ marginTop: 16, opacity: 0.8, fontSize: '0.9rem' }}>
            Check the browser console for details. After fixing env or code, refresh the page.
          </p>
        </div>
      )
    }
    return this.props.children
  }
}
