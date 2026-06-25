import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchCoinDetails } from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';

export default function CoinDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: coin, isLoading, isError, error } = useQuery({
    queryKey: ['coin', id],
    queryFn: () => fetchCoinDetails(id),
    refetchInterval: 10000, 
  });

  if (isLoading) return <SkeletonLoader />;
  if (isError) return <div className="error-text">Error: {error.message}</div>;

  return (
    <div className="details-page-wrapper">
      <div className="details-container">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Back to Dashboard
        </button>

        <div className="details-header">
          <img src={coin?.image?.large} alt={coin?.name} className="details-icon" />
          <h1>
            {coin?.name} <span className="details-symbol">({coin?.symbol?.toUpperCase()})</span>
          </h1>
        </div>

        <h2 className="details-price">
          ${coin?.market_data?.current_price?.usd?.toLocaleString()}
        </h2>

        <p 
          className="details-desc"
          dangerouslySetInnerHTML={{ __html: coin?.description?.en?.split('. ').slice(0, 2).join('. ') + '.' }} 
        />

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">MARKET CAP</span>
            <p className="stat-value">${coin?.market_data?.market_cap?.usd?.toLocaleString()}</p>
          </div>
          <div className="stat-box">
            <span className="stat-label">24H HIGH</span>
            <p className="stat-value" style={{ color: '#10b981' }}>${coin?.market_data?.high_24h?.usd?.toLocaleString()}</p>
          </div>
          <div className="stat-box">
            <span className="stat-label">24H LOW</span>
            <p className="stat-value" style={{ color: '#ef4444' }}>${coin?.market_data?.low_24h?.usd?.toLocaleString()}</p>
          </div>
          <div className="stat-box">
            <span className="stat-label">CIRCULATING SUPPLY</span>
            <p className="stat-value">{coin?.market_data?.circulating_supply?.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}