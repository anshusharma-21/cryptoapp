import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="notfound-wrapper">
      <h1 className="notfound-title">404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: '#94a3b8' }}>Opps! The route you are trying to reach doesn't exist.</p>
      <Link to="/" className="notfound-link">
        Back to Dashboard
      </Link>
    </div>
  );
}