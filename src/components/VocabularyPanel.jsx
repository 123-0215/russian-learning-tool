// src/components/VocabularyPanel.jsx
import { useState } from 'react';
import { getWordsByLevel, getLevels } from '../vocabulary';

export default function VocabularyPanel({ onWordSelect }) {
    const [selectedLevel, setSelectedLevel] = useState('A1');
    const words = getWordsByLevel(selectedLevel);
    const levels = getLevels();

    return (
        <div className="vocab-section">
            <div className="vocab-header">
                <label htmlFor="levelSelect">📚 选择等级：</label>
                <select
                    id="levelSelect"
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                >
                    {levels.map(level => (
                        <option key={level} value={level}>{level}</option>
                    ))}
                </select>
                <span className="word-count">共 {words.length} 个词</span>
            </div>
            <div className="word-list">
                {words.map(item => (
                    <span
                        key={item.word}
                        className="word-tag"
                        onClick={() => onWordSelect(item.word)}
                    >
                        {item.word}
                        <span className="tag-meaning">{item.meaning}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}