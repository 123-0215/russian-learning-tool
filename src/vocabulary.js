// src/vocabulary.js
// 这是你的核心词汇库，和纯 JS 版本完全一致

export const VOCABULARY = {
    "A1": [
        { word: "читать", meaning: "读" },
        { word: "писать", meaning: "写" },
        { word: "говорить", meaning: "说" },
        { word: "смотреть", meaning: "看" },
        { word: "слушать", meaning: "听" },
        { word: "книга", meaning: "书" },
        { word: "дом", meaning: "房子" },
        { word: "машина", meaning: "汽车" },
        { word: "работа", meaning: "工作" },
        { word: "семья", meaning: "家庭" },
        { word: "друг", meaning: "朋友" },
        { word: "вода", meaning: "水" },
        { word: "еда", meaning: "食物" },
        { word: "время", meaning: "时间" },
        { word: "город", meaning: "城市" }
    ],
    "A2": [
        { word: "понимать", meaning: "理解" },
        { word: "объяснять", meaning: "解释" },
        { word: "встречать", meaning: "遇见" }
    ],
    "B1": [
        { word: "развивать", meaning: "发展" },
        { word: "улучшать", meaning: "改善" }
    ],
    "B2": [
        { word: "анализировать", meaning: "分析" }
    ],
    "C1": [
        { word: "интерпретировать", meaning: "诠释" }
    ],
    "C2": [
        { word: "систематизировать", meaning: "系统化" }
    ]
};

export function getWordsByLevel(level) {
    return VOCABULARY[level] || [];
}

export function getLevels() {
    return Object.keys(VOCABULARY);
}