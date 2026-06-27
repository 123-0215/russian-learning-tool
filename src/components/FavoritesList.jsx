// src/components/FavoritesList.jsx
export default function FavoritesList({ favorites, onWordSelect, onRemove }) {
  if (favorites.length === 0) {
    return (
      <div className="favorites-section">
        <div className="favorites-header">
          <span className="favorites-title">⭐ 我的生词本</span>
          <span className="favorites-count">0 个词</span>
        </div>
        <div className="favorites-list">
          <span className="empty-message">还没有收藏任何单词</span>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      <div className="favorites-header">
        <span className="favorites-title">⭐ 我的生词本</span>
        <span className="favorites-count">{favorites.length} 个词</span>
      </div>
      <div className="favorites-list">
        {favorites.map((item) => (
          <span
            key={item.word}
            className="favorite-tag"
            onClick={() => onWordSelect(item.word)}
          >
            {item.word}
            <span className="fav-meaning">{item.meaning || ''}</span>
            <span
              className="remove-fav"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.word);
              }}
            >
              ✕
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}