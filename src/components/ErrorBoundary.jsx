import { Component } from 'react'

/** Keeps the page usable if WebGL is unavailable or a scene fails. */
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('[3D scene unavailable]', error)
    this.props.onError?.(error)
  }
  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
