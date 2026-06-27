// src/services/deepseek.js

// 从环境变量中读取 API Key
const API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY;
const API_URL = 'https://api.deepseek.com/chat/completions';

/**
 * 调用 DeepSeek API 分析俄语单词
 * @param {string} word - 俄语单词
 * @returns {Promise<Object>} 解析后的 JSON 数据
 */
export async function queryWordWithAI(word) {
  // 1. 检查 API Key 是否配置
  if (!API_KEY || API_KEY === 'sk-你的真实Key') {
    throw new Error('请先在 .env.local 文件中配置你的 DeepSeek API Key');
  }

  // 2. 构造提示词（和纯 JS 版本完全一样）
  const prompt = `
你是一位俄语语言学专家。请分析俄语单词“${word}”。

请严格按照以下 JSON 格式返回结果（不要包含任何其他文字，只返回 JSON）：
{
    "word": "俄语原词",
    "pos": "词性（名词/动词/形容词/副词等）",
    "meaning": "中文释义",
    "pronunciation": "用拉丁字母标注发音和重音",
    "root": "词根（如果没有就写 null）",
    "prefix": "前缀（如果没有就写 null）",
    "suffix": "后缀（如果没有就写 null）",
    "conjugation": {
        "я": "第一人称单数变位",
        "ты": "第二人称单数变位",
        "он": "第三人称单数变位",
        "мы": "第一人称复数变位",
        "вы": "第二人称复数变位",
        "они": "第三人称复数变位"
    },
    "synonyms": ["同义词1", "同义词2"],
    "antonyms": ["反义词1", "反义词2"],
    "examples": ["例句1（俄语） — 中文翻译", "例句2（俄语） — 中文翻译"]
}

注意：
- 如果该词不是动词，conjugation 字段返回 null。
- 如果没有同义词或反义词，返回空数组 []。
- 例句至少提供 2 个。
`;

  // 3. 发起网络请求
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: '你是一位俄语语言学专家，擅长词源分析和语法解析。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 800
    })
  });

  // 4. 处理 HTTP 错误
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`API 请求失败：${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content;

  // 5. 清理 Markdown 标记（AI 有时会返回 ```json ... ```）
  let cleanContent = content.trim();
  if (cleanContent.startsWith('```json')) {
    cleanContent = cleanContent.replace(/```json\n?/, '').replace(/\n?```$/, '');
  } else if (cleanContent.startsWith('```')) {
    cleanContent = cleanContent.replace(/```\n?/, '').replace(/\n?```$/, '');
  }

  // 6. 解析 JSON
  try {
    return JSON.parse(cleanContent);
  } catch (parseError) {
    console.error('AI 返回的不是合法 JSON:', cleanContent);
    throw new Error('AI 返回的数据格式异常，请稍后重试');
  }
}
// src/services/deepseek.js（在文件末尾添加）

/**
 * 调用 DeepSeek API 分析俄语句子
 * @param {string} sentence - 俄语句子
 * @returns {Promise<Object>} 解析后的 JSON 数据
 */
export async function querySentenceWithAI(sentence) {
  // 检查 API Key
  if (!API_KEY || API_KEY === 'sk-你的真实Key') {
    throw new Error('请先在 .env.local 文件中配置你的 DeepSeek API Key');
  }

  const prompt = `
你是一位俄语语法专家。请分析俄语句子：“${sentence}”。

请严格按照以下 JSON 格式返回结果（不要包含任何其他文字，只返回 JSON）：
{
    "original": "俄语原句",
    "translation": "中文翻译",
    "components": {
        "主语": "...",
        "谓语": "...",
        "宾语": "...",
        "定语": "...（如果没有就写 null）",
        "状语": "...（如果没有就写 null）"
    },
    "word_order_explanation": "用中文解释这个句子的语序，比如为什么宾语放在某个位置，状语为什么前置/后置等",
    "clause_analysis": "如果有从句，分析从句结构和功能；如果没有从句，写'该句为简单句，无从句'"
}
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: '你是一位俄语语法专家，擅长句子结构分析和语序解释。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 800
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`API 请求失败：${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content;

  let cleanContent = content.trim();
  if (cleanContent.startsWith('```json')) {
    cleanContent = cleanContent.replace(/```json\n?/, '').replace(/\n?```$/, '');
  } else if (cleanContent.startsWith('```')) {
    cleanContent = cleanContent.replace(/```\n?/, '').replace(/\n?```$/, '');
  }

  try {
    return JSON.parse(cleanContent);
  } catch (parseError) {
    console.error('AI 返回的不是合法 JSON:', cleanContent);
    throw new Error('AI 返回的数据格式异常，请稍后重试');
  }
}