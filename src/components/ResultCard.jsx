// src/components/ResultCard.jsx
import { useState } from 'react';
import ConjugationTable from './ConjugationTable';
import FavoriteButton from './FavoriteButton';

export default function ResultCard({ result, isFavorited, onToggleFavorite }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const { word, pos, meaning, pronunciation, root, prefix, suffix, conjugation, examples } = result;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        // 降级方案（兼容旧浏览器）
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
  };

  return (
    <div className="word-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          {word}
          <button
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={() => handleCopy(`${word}: ${meaning}`)}
            title="复制单词和释义"
          >
            {copied ? '✅' : '📋'}
          </button>
        </h2>
        <FavoriteButton
          wordData={{ word, meaning, pos }}
          isFavorited={isFavorited}
          onToggle={onToggleFavorite}
        />
      </div>

      <span className="pos">{pos}</span>
      <div className="meaning">📖 {meaning}</div>
      {pronunciation && <div className="pronunciation">🔊 {pronunciation}</div>}

      {(root || prefix || suffix) && (
        <div className="morphology">
          {root && <span><strong>词根：</strong>{root}</span>}
          {prefix && <span><strong>前缀：</strong>{prefix}</span>}
          {suffix && <span><strong>后缀：</strong>{suffix}</span>}
        </div>
      )}

      {conjugation && <ConjugationTable conjugation={conjugation} />}

      {examples && examples.length > 0 && (
        <div className="examples">
          <div className="section-title">📝 例句</div>
          {examples.map((ex, idx) => (
            <div key={idx}>📌 {ex}</div>
          ))}
        </div>
      )}
    </div>
  );
}