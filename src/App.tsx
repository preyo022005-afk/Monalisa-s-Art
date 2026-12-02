/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Component, type ErrorInfo, type ReactNode} from 'react';

interface BoundaryProps {
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = {hasError: false};

  static getDerivedStateFromError(): BoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('Storefront boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <div></div>
    </ErrorBoundary>
  );
}
