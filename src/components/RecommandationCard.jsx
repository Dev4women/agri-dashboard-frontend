function RecommandationCard({ recommandation }) {
  if (!recommandation) return null;

  return (
    <div className="recommandation-card">
      <h3>💡 Recommandation IA</h3>
      <div className="recommandation-lang" dir="rtl">
        <p className="lang-label">🇩🇿 العربية</p>
        <p>{recommandation.ar}</p>
      </div>
      <div className="recommandation-lang">
        <p className="lang-label">🇫🇷 Français</p>
        <p>{recommandation.fr}</p>
      </div>
      <div className="recommandation-lang">
        <p className="lang-label">🇬🇧 English</p>
        <p>{recommandation.en}</p>
      </div>
    </div>
  );
}

export default RecommandationCard;