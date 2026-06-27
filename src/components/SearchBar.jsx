// src/components/SearchBar.jsx
export default function SearchBar({ word, setWord, onSearch, loading }) {
  return (
    <div className="search-area">
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        placeholder="例如：читать"
      />
      <button onClick={onSearch} disabled={loading}>
        {loading ? '⏳ 查询中...' : '🔍 查询'}
      </button>
    </div>
  );
}