import { Component, type ReactNode } from 'react';
import { assetUrl } from '../utils/assetUrl';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ThreeErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url('${assetUrl('/assets/aerial-night-plate.webp')}')` }}
        />
      );
    }
    return this.props.children;
  }
}
