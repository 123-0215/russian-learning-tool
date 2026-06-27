// src/components/ConjugationTable.jsx
export default function ConjugationTable({ conjugation }) {
  if (!conjugation) return null;

  const rows = [
    ['я', conjugation.я],
    ['ты', conjugation.ты],
    ['он/она', conjugation.он],
    ['мы', conjugation.мы],
    ['вы', conjugation.вы],
    ['они', conjugation.они]
  ];

  return (
    <div className="conjugation">
      <div className="section-title">🔄 动词变位</div>
      <div className="conj-grid">
        {rows.map(([pronoun, form]) => (
          <span key={pronoun}><strong>{pronoun}</strong> {form}</span>
        ))}
      </div>
    </div>
  );
}