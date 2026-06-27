// src/components/DataManagement.jsx
import { useRef } from 'react';

export default function DataManagement({ onExport, onImport }) {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    onImport(file);
    event.target.value = ''; // 重置，允许重复选择同一文件
  };

  return (
    <div className="data-management-section">
      <div className="data-header">
        <span className="data-title">💾 数据管理</span>
        <span className="data-subtitle">备份或恢复你的生词本和历史记录</span>
      </div>
      <div className="data-actions">
        <button className="btn-export" onClick={onExport}>
          📥 导出数据
        </button>
        <button className="btn-import" onClick={handleImportClick}>
          📤 导入数据
        </button>
        <input
          type="file"
          ref={fileInputRef}
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}