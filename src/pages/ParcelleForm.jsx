import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getParcelle, createParcelle, updateParcelle } from "../services/api";
import { addParcelle, updateParcelleInStore } from "../store/parcellesSlice";

function ParcelleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    nom: "",
    wilaya: "",
    culture: "",
    surface: "",
    sousSerre: false,
    arbresOmbrage: false,
    irrigation: "aucune",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      async function fetchParcelle() {
        try {
          const response = await getParcelle(id);
          setFormData(response.data);
        } catch (err) {
          setError("Parcelle introuvable / Plot not found / القطعة غير موجودة");
        }
      }
      fetchParcelle();
    }
  }, [id, isEditing]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEditing) {
        const response = await updateParcelle(id, formData);
        dispatch(updateParcelleInStore(response.data));
      } else {
        const response = await createParcelle(formData);
        dispatch(addParcelle(response.data));
      }
      navigate("/");
    } catch (err) {
      setError("Erreur lors de la sauvegarde / Save error / خطأ في الحفظ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="parcelle-form-page">
      <Link to="/" className="back-link">← Retour / Back / رجوع</Link>

      <h1>
        {isEditing
          ? "Modifier la parcelle / Edit plot / تعديل القطعة"
          : "Nouvelle parcelle / New plot / قطعة جديدة"}
      </h1>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Nom de la parcelle / Plot name / اسم القطعة</label>
        <input
          type="text"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          required
        />

        <label>Wilaya / Province / الولاية</label>
        <input
          type="text"
          name="wilaya"
          placeholder="Ex: Adrar, Biskra, Sétif..."
          value={formData.wilaya}
          onChange={handleChange}
          required
        />

        <label>Culture / المحصول</label>
        <input
          type="text"
          name="culture"
          placeholder="Ex: Blé, Orge, Tomate..."
          value={formData.culture}
          onChange={handleChange}
          required
        />

        <label>Surface (hectares) / المساحة (هكتار)</label>
        <input
          type="number"
          name="surface"
          value={formData.surface}
          onChange={handleChange}
          required
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="sousSerre"
            checked={formData.sousSerre}
            onChange={handleChange}
          />
          Sous serre / Greenhouse / تحت الدفيئة
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="arbresOmbrage"
            checked={formData.arbresOmbrage}
            onChange={handleChange}
          />
          Arbres d'ombrage à proximité / Nearby shade trees / أشجار الظل القريبة
        </label>

        <label>Type d'irrigation / Irrigation type / نوع الري</label>
        <select name="irrigation" value={formData.irrigation} onChange={handleChange}>
          <option value="aucune">Aucune / None / لا يوجد</option>
          <option value="goutte-a-goutte">Goutte-à-goutte / Drip / بالتنقيط</option>
          <option value="aspersion">Aspersion / Sprinkler / بالرش</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading
            ? "Sauvegarde... / Saving..."
            : isEditing
            ? "Mettre à jour / Update / تحديث"
            : "Créer / Create / إنشاء"}
        </button>
      </form>
    </div>
  );
}

export default ParcelleForm;