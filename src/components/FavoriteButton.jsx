// src/components/FavoriteButton.jsx
export default function FavoriteButton({ wordData, isFavorited, onToggle }) {
  return (
    <button
      className={`favorite-btn ${isFavorited ? 'favorited' : 'not-favorited'}`}
      onClick={() => onToggle(wordData)}
      title={isFavorited ? '取消收藏' : '收藏'}
    >
      {isFavorited ? '⭐' : '☆'}
    </button>
  );
}