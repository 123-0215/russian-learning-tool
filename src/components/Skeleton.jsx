// src/components/Skeleton.jsx
export default function Skeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-line skeleton-title"></div>
      <div className="skeleton-line skeleton-pos"></div>
      <div className="skeleton-line skeleton-meaning"></div>
      <div className="skeleton-line skeleton-pronunciation"></div>
      <div className="skeleton-line skeleton-morphology"></div>
      <div className="skeleton-line skeleton-conj"></div>
      <div className="skeleton-line skeleton-example"></div>
      <div className="skeleton-line skeleton-example"></div>
    </div>
  );
}