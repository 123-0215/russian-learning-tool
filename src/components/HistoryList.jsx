// src/components/HistoryList.jsx
export default function HistoryList({ history, onWordSelect, onRemove, onClear }) {
  // 格式化时间
  const formatTime = (timestamp) => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN');
  };

  if (history.length === 0) {
    return (
      <div className="history-section">
        <div className="history-header">
          <span className="history-title">📜 历史记录</span>
          <span className="history-count">0 条</span>
        </div>
        <div className="history-list">
          <span className="empty-message">还没有查询记录</span>
        </div>
      </div>
    );
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <span className="history-title">📜 历史记录</span>
        <span className="history-count">{history.length} 条</span>
        <button
          className="clear-history-btn"
          onClick={onClear}
        >
          清空
        </button>
      </div>
      <div className="history-list">
        {history.map((item) => {
          const timeStr = formatTime(item.timestamp);
          const typeLabel = item.type === 'sentence' ? '📝 句子' : '📖 单词';
          return (
            <div
              key={item.word + item.timestamp}
              className="history-item"
              onClick={() => onWordSelect(item.word)}
            >
              <span className="h-word">{item.word}</span>
              <span className="h-type">{typeLabel}</span>
              <span className="h-trans">{item.translation || '—'}</span>
              <span className="h-time">{timeStr}</span>
              <span
                className="del-history"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(item.word);
                }}
              >
                ✕
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}