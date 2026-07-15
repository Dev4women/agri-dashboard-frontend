import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getParcelle, deleteParcelle, getWeather, getRecommandation } from "../services/api";
import WeatherCard from "../components/WeatherCard";
import RecommandationCard from "../components/RecommandationCard";

function ParcelleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [parcelle, setParcelle] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [recommandation, setRecommandation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingAI, setLoadingAI] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getParcelle(id);
        setParcelle(response.data);
        const weatherResponse = await getWeather(response.data.wilaya);
        setWeatherData(weatherResponse.data);
      } catch (err) {
        setError("Parcelle introuvable / Plot not found / القطعة غير موجودة");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  async function handleGetRecommandation() {
    if (!parcelle || !weatherData) return;
    setLoadingAI(true);
    try {
      const current = weatherData.list[0];
      const response = await getRecommandation({
        culture: parcelle.culture,
        sousSerre: parcelle.sousSerre,
        arbresOmbrage: parcelle.arbresOmbrage,
        irrigation: parcelle.irrigation,
        meteoDescription: current.weather[0].description,
        temperature: Math.round(current.main.temp),
      });
      setRecommandation(response.data.recommandation);
    } catch (err) {
      setError("Erreur lors de la génération de la recommandation");
    } finally {
      setLoadingAI(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Supprimer cette parcelle ? / Delete this plot?")) return;
    try {
      await deleteParcelle(id);
      navigate("/");
    } catch (err) {
      setError("Erreur lors de la suppression");
    }
  }

  if (loading) return <p className="status-message">Chargement... / Loading...</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (!parcelle) return null;

  return (
    <div className="parcelle-detail-page">
      <Link to="/" className="back-link">← Retour / Back / رجوع</Link>

      <div className="detail-header">
        <h1>{parcelle.nom}</h1>
        <span className="parcelle-culture">{parcelle.culture}</span>
      </div>

      <p className="parcelle-wilaya">📍 {parcelle.wilaya} — {parcelle.surface} ha</p>

      <div className="parcelle-tags">
        {parcelle.sousSerre && <span className="tag">🏠 Sous serre</span>}
        {parcelle.arbresOmbrage && <span className="tag">🌳 Arbres d'ombrage</span>}
        <span className="tag">💧 {parcelle.irrigation}</span>
      </div>

      <WeatherCard weatherData={weatherData} />

      <button onClick={handleGetRecommandation} disabled={loadingAI} className="btn-ai">
        {loadingAI
          ? "Génération... / Generating... / جاري التوليد..."
          : "🤖 Obtenir une recommandation IA"}
      </button>

      <RecommandationCard recommandation={recommandation} />

      <div className="detail-actions">
        <Link to={`/parcelles/${id}/edit`} className="btn-edit">
          Modifier / Edit / تعديل
        </Link>
        <button onClick={handleDelete} className="btn-delete">
          Supprimer / Delete / حذف
        </button>
      </div>
    </div>
  );
}

export default ParcelleDetail;