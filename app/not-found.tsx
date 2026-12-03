import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="container text-center section-margin error-view-wrapper">
      <div className="error-view-card">
        <span className="sub-header">404 Error</span>
        <h1 className="display-title display-title-md error-view-title">Page Not Found</h1>
        <p className="error-view-description">
          The page you are looking for might have been moved or does not exist.
        </p>
        <div className="error-view-actions">
          <Link href="/" className="btn-gold">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
