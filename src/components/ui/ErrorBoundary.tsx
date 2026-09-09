import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Qué mostrar si algo falla. */
  fallback: ReactNode;
}

interface State {
  failed: boolean;
}

/**
 * Aísla una parte de la interfaz: si revienta, revienta sola.
 * Se usa alrededor del visor 3D para que un problema ahí nunca se lleve
 * puesta la ficha de la molécula ni el resto de la aplicación.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Error aislado por ErrorBoundary:', error, info.componentStack);
  }

  render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
