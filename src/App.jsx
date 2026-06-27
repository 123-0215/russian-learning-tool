// src/App.jsx
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import SentenceResult from './components/SentenceResult';
import VocabularyPanel from './components/VocabularyPanel';
import FavoritesList from './components/FavoritesList';
import HistoryList from './components/HistoryList';
import DataManagement from './components/DataManagement';
import Skeleton from './components/Skeleton';
import { useToast } from './context/ToastContext';
import { queryWordWithAI, querySentenceWithAI } from './services/deepseek';
import './App.css';

// ---------- 本地模拟数据 ----------
const mockData = {
  'читать': {
    word: 'читать',
    pos: '动词',
    meaning: '读',
    pronunciation: 'chi-tat\'',
    root: 'чит',
    prefix: null,
    suffix: 'ать',
    conjugation: { я: 'читаю', ты: 'читаешь', он: 'читает', мы: 'читаем', вы: 'читаете', они: 'читают' },
    synonyms: ['прочитать', 'почитать'],
    antonyms: ['писать'],
    examples: ['Я читаю книгу. — 我在读书。', 'Она читает газету. — 她在读报纸。']
  },
  'говорить': {
    word: 'говорить',
    pos: '动词',
    meaning: '说',
    pronunciation: 'ga-va-REET\'',
    root: 'говор',
    prefix: null,
    suffix: 'ить',
    conjugation: { я: 'говорю', ты: 'говоришь', он: 'говорит', мы: 'говорим', вы: 'говорите', они: 'говорят' },
    synonyms: ['сказать', 'разговаривать'],
    antonyms: ['молчать'],
    examples: ['Я говорю по-русски. — 我说俄语。', 'Он говорит по-английски. — 他说英语。']
  }
};

const MAX_HISTORY = 100;

function App() {
  const { showToast } = useToast();

  const [word, setWord] = useState('читать');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [queryType, setQueryType] = useState('word');

  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('russian_favorites');
    return stored ? JSON.parse(stored) : [];
  });

  const [history, setHistory] = useState(() => {
    const stored = localStorage.getItem('russian_history');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('russian_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('russian_history', JSON.stringify(history));
  }, [history]);

  // ---------- 历史记录 ----------
  const addHistory = (word, type, translation) => {
    setHistory(prev => {
      const filtered = prev.filter(item => item.word !== word);
      const updated = [{ word, type, translation: translation || '', timestamp: Date.now() }, ...filtered];
      return updated.slice(0, MAX_HISTORY);
    });
  };

  const removeHistoryItem = (word) => {
    setHistory(prev => prev.filter(item => item.word !== word));
  };

  const clearAllHistory = () => {
    if (window.confirm('⚠️ 确定要删除所有历史记录吗？')) {
      setHistory([]);
      showToast('已清空所有历史记录', 'info');
    }
  };

  // ---------- 生词本 ----------
  const isFavorited = (word) => favorites.some(item => item.word === word);

  const toggleFavorite = (wordData) => {
    const exists = favorites.some(item => item.word === wordData.word);
    if (exists) {
      setFavorites(favorites.filter(item => item.word !== wordData.word));
      showToast(`已取消收藏“${wordData.word}”`, 'info');
    } else {
      setFavorites([...favorites, {
        word: wordData.word,
        meaning: wordData.meaning || '',
        pos: wordData.pos || ''
      }]);
      showToast(`已收藏“${wordData.word}”`, 'success');
    }
  };

  const removeFavorite = (word) => {
    setFavorites(favorites.filter(item => item.word !== word));
    showToast(`已从生词本移除“${word}”`, 'info');
  };

  // ---------- 数据导出 ----------
  const handleExport = () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toLocaleString('zh-CN'),
      favorites: favorites,
      history: history
    };
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const dateStr = new Date().toISOString().slice(0, 10);
    a.download = `俄语学习数据_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('数据导出成功！', 'success');
  };

  // ---------- 数据导入 ----------
  const handleImport = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.favorites || !data.history) {
          showToast('无效的数据文件：缺少 favorites 或 history 字段', 'error');
          return;
        }
        if (!Array.isArray(data.favorites) || !Array.isArray(data.history)) {
          showToast('数据格式错误：favorites 和 history 必须是数组', 'error');
          return;
        }
        setFavorites(data.favorites);
        setHistory(data.history);
        showToast(`✅ 导入成功！共导入 ${data.favorites.length} 个生词，${data.history.length} 条历史记录。`, 'success');
      } catch (error) {
        console.error('导入失败:', error);
        showToast(`导入失败：${error.message}`, 'error');
      }
    };
    reader.onerror = () => {
      showToast('读取文件失败，请重试', 'error');
    };
    reader.readAsText(file);
  };

  // ---------- 搜索 ----------
  const handleSearch = async (searchWord = null) => {
    const queryWord = searchWord !== null ? searchWord : word.trim();
    if (!queryWord) {
      setError('请输入俄语单词或句子');
      return;
    }

    const isSentence = queryWord.includes(' ');
    setQueryType(isSentence ? 'sentence' : 'word');

    setLoading(true);
    setError('');
    setResult(null);

    try {
      let data;
      if (isSentence) {
        data = await querySentenceWithAI(queryWord);
        setResult(data);
        addHistory(queryWord, 'sentence', data.translation || '');
      } else {
        data = await queryWordWithAI(queryWord);
        setResult(data);
        addHistory(queryWord, 'word', data.meaning || '');
      }
    } catch (err) {
      console.warn('AI 查询失败:', err);
      if (!queryWord.includes(' ')) {
        const mockResult = mockData[queryWord.toLowerCase()];
        if (mockResult) {
          setResult(mockResult);
          addHistory(queryWord, 'word', mockResult.meaning || '');
          return;
        }
      }
      setError(err.message || '查询失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleWordSelect = (selectedWord) => {
    setWord(selectedWord);
    handleSearch(selectedWord);
  };

  // ---------- 渲染 ----------
  return (
    <div className="container">
      <h1>🇷🇺 俄语智能学习工具</h1>
      <p className="subtitle">React 版 · 输入俄语单词或句子，AI 帮你分析</p>

      <SearchBar
        word={word}
        setWord={setWord}
        onSearch={() => handleSearch()}
        loading={loading}
      />

      <VocabularyPanel onWordSelect={handleWordSelect} />

      <div className="result-area">
        {error && <div className="error">❌ {error}</div>}
        {loading ? (
          <Skeleton />
        ) : (
          <>
            {queryType === 'sentence' ? (
              <SentenceResult result={result} />
            ) : (
              <ResultCard
                result={result}
                isFavorited={result ? isFavorited(result.word) : false}
                onToggleFavorite={toggleFavorite}
              />
            )}
          </>
        )}
      </div>

      <FavoritesList
        favorites={favorites}
        onWordSelect={handleWordSelect}
        onRemove={removeFavorite}
      />

      <HistoryList
        history={history}
        onWordSelect={handleWordSelect}
        onRemove={removeHistoryItem}
        onClear={clearAllHistory}
      />

      <DataManagement onExport={handleExport} onImport={handleImport} />
    </div>
  );
}

export default App;