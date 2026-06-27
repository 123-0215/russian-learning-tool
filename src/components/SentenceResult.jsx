// src/components/SentenceResult.jsx
import { useState } from 'react';

export default function SentenceResult({ result }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const { original, translation, components, word_order_explanation, clause_analysis } = result;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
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

  const renderComponents = () => {
    if (!components) return null;
    const comps = Object.entries(components).filter(([_, value]) => value && value !== 'null');
    if (comps.length === 0) return null;

    return (
      <div className="sentence-components">
        <div className="section-title">🔍 句子成分</div>
        {comps.map(([key, value]) => (
          <div key={key} className="component-row">
            <span className="component-label">{key}：</span>
            <span className="component-value">{value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="sentence-card">
      <div className="sentence-original">
        📝 {original}
        <button
          className={`copy-btn ${copied ? 'copied' : ''}`}
          onClick={() => handleCopy(`${original}\n翻译：${translation || ''}`)}
          title="复制句子和翻译"
        >
          {copied ? '✅' : '📋'}
        </button>
      </div>
      <div className="sentence-translation">🌐 {translation || '暂无翻译'}</div>

      {renderComponents()}

      {word_order_explanation && (
        <div className="word-order-box">
          <span className="word-order-label">📌 语序解释</span>
          <div className="word-order-text">{word_order_explanation}</div>
        </div>
      )}

      {clause_analysis && (
        <div className="clause-box">
          <span className="clause-label">📎 从句结构</span>
          <div className="clause-text">{clause_analysis}</div>
        </div>
      )}
    </div>
  );
}