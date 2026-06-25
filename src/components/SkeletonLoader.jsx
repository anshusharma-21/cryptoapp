export default function SkeletonLoader() {
  const skeletonCards = Array(6).fill(0);

  return (
    <div className="skeleton-grid">
      {skeletonCards.map((_, index) => (
        <div key={index} className="shimmer-card"></div>
      ))}
    </div>
  );
}