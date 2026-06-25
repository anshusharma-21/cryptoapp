import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { fetchMarkets } from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: coins, isLoading, isError, error } = useQuery({
    queryKey: ['markets'],
    queryFn: fetchMarkets
  });

  if (isLoading) return <SkeletonLoader />;
  if (isError) return <div className="error-text">Error: {error.message}</div>;

  return (
    <div className="dashboard-wrapper">
      <h1 className="dashboard-title">Top Cryptocurrencies</h1>
      
      <div className="crypto-grid">
        {coins?.map((coin) => (
          <div 
            key={coin.id} 
            onClick={() => navigate(`/coin/${coin.id}`)}
            className="coin-card"
          >
            <div className="card-header">
              <img src={coin.image} alt={coin.name} className="coin-icon" />
              <div>
                <div className="coin-name">{coin.name}</div>
                <div className="coin-symbol">{coin.symbol}</div>
              </div>
            </div>
            
            <h2 className="coin-price">
              ${coin.current_price?.toLocaleString()}
            </h2>
            
            <span className={`badge ${coin.price_change_percentage_24h >= 0 ? 'badge-green' : 'badge-red'}`}>
              {coin.price_change_percentage_24h >= 0 ? '+' : ''}{coin.price_change_percentage_24h?.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}