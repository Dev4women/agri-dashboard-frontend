import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getParcelles, deleteParcelle, getWeather, getRecommandation } from "../services/api";
import { setParcelles, removeParcelle, setLoading, setError } from "../store/parcellesSlice";
import WeatherCard from "../components/WeatherCard";
import RecommandationCard from "../components/RecommandationCard";

const irrigationLabels = {
  "aucune": "Aucune / None / لا يوجد",
  "goutte-a-goutte": "Goutte-à-goutte / Drip / بالتنقيط",
  "aspersion": "Aspersion / Sprinkler / بالرش",
};

function Dashboard() {
  const dispatch = useDispatch();
  const { items: parcelles, loading, error } = useSelector((state) => state.parcelles);
  const [weatherByWilaya, setWeatherByWilaya] = useState({});
  const [recommandations, setRecommandations] = useState({});
  const [loadingAI, setLoadingAI] = useState({});

  useEffect(() => {
    fetchParcelles();
  }, []);

  useEffect(() => {
    parcelles.forEach((parcelle) => {
      if (!weatherByWilaya[parcelle.wilaya]) {
        fetchWeather(parcelle.wilaya);
      }
    });
  }, [parcelles]);

  async function fetchParcelles() {
    dispatch(setLoading());
    try {
      const response = await getParcelles();
      dispatch(setParcelles(response.data));
    } catch (err) {
      dispatch(setError("Erreur lors du chargement des parcelles"));
    }
  }

  async function fetchWeather(wilaya) {
    try {
      const response = await getWeather(wilaya);
      setWeatherByWilaya((prev) => ({ ...prev, [wilaya]: response.data }));
    } catch (err) {
      console.error("Erreur météo pour", wilaya);
    }
  }

  async function handleGetRecommandation(parcelle) {
    const weatherData = weatherByWilaya[parcelle.wilaya];
    if (!weatherData) return;

    setLoadingAI((prev) => ({ ...prev, [parcelle._id]: true }));
    try {
      const current = weatherData.list[0];
      const forecast = weatherData.list.slice(0, 8).map((w) => ({
        temp: Math.round(w.main.temp),
        desc: w.weather[0].description,
      }));

      const response = await getRecommandation({
        culture: parcelle.culture,
        surface: parcelle.surface,
        sousSerre: parcelle.sousSerre,
        arbresOmbrage: parcelle.arbresOmbrage,
        irrigation: parcelle.irrigation,
        meteoDescription: current.weather[0].description,
        temperature: Math.round(current.main.temp),
        previsions: forecast,
      });
      setRecommandations((prev) => ({ ...prev, [parcelle._id]: response.data.recommandation }));
    } catch (err) {
      dispatch(setError("Erreur lors de la génération de la recommandation"));
    } finally {
      setLoadingAI((prev) => ({ ...prev, [parcelle._id]: false }));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cette parcelle ? / Delete this plot? / حذف هذه القطعة؟")) return;
    try {
      await deleteParcelle(id);
      dispatch(removeParcelle(id));
    } catch (err) {
      dispatch(setError("Erreur lors de la suppression"));
    }
  }

  if (loading) return <p className="status-message">Chargement... / Loading... / جاري التحميل...</p>;
  if (error) return <p className="status-message error">{error}</p>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Mes Parcelles / My Plots / قطع أراضي</h1>
        <Link to="/parcelles/new" className="btn-add">
          + Ajouter / Add / إضافة
        </Link>
      </div>

      {parcelles.length === 0 ? (
        <p className="status-message">
          Aucune parcelle. Ajoutez-en une ! / No plots yet. Add one! / لا توجد قطع. أضف واحدة!
        </p>
      ) : (
        <div className="parcelles-grid">
          {parcelles.map((parcelle) => (
            <div key={parcelle._id} className="parcelle-card">
              <div className="parcelle-header">
                <h2>{parcelle.nom}</h2>
                <span className="parcelle-culture">{parcelle.culture}</span>
              </div>
              <p className="parcelle-wilaya">📍 {parcelle.wilaya}</p>

              <WeatherCard weatherData={weatherByWilaya[parcelle.wilaya]} />

              <div className="parcelle-tags">
                {parcelle.sousSerre && <span className="tag">🏠 Sous serre / Greenhouse / دفيئة</span>}
                {parcelle.arbresOmbrage && <span className="tag">🌳 Ombrage / Shade / ظل</span>}
                <span className="tag">💧 {irrigationLabels[parcelle.irrigation]}</span>
              </div>

              <button
                onClick={() => handleGetRecommandation(parcelle)}
                disabled={loadingAI[parcelle._id]}
                className="btn-ai"
              >
                {loadingAI[parcelle._id]
                  ? "Génération... / Generating... / جاري التوليد..."
                  : "🤖 Recommandation IA / AI Advice / نصيحة الذكاء الاصطناعي"}
              </button>

              <RecommandationCard recommandation={recommandations[parcelle._id]} />

              <div className="parcelle-actions">
                <Link to={`/parcelles/${parcelle._id}`} className="btn-view">
                  Voir / View / عرض
                </Link>
                <Link to={`/parcelles/${parcelle._id}/edit`} className="btn-edit">
                  Modifier / Edit / تعديل
                </Link>
                <button onClick={() => handleDelete(parcelle._id)} className="btn-delete">
                  Supprimer / Delete / حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;