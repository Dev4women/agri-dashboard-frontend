const weatherTranslations = {
  "ciel dégagé": { fr: "Ciel dégagé", en: "Clear sky", ar: "سماء صافية" },
  "peu nuageux": { fr: "Peu nuageux", en: "Few clouds", ar: "غيوم قليلة" },
  "nuageux": { fr: "Nuageux", en: "Cloudy", ar: "غائم" },
  "partiellement nuageux": { fr: "Partiellement nuageux", en: "Partly cloudy", ar: "غائم جزئياً" },
  "couvert": { fr: "Couvert", en: "Overcast", ar: "غائم كلياً" },
  "pluie légère": { fr: "Pluie légère", en: "Light rain", ar: "مطر خفيف" },
  "pluie modérée": { fr: "Pluie modérée", en: "Moderate rain", ar: "مطر معتدل" },
  "pluie": { fr: "Pluie", en: "Rain", ar: "مطر" },
  "orage": { fr: "Orage", en: "Thunderstorm", ar: "عاصفة رعدية" },
  "neige": { fr: "Neige", en: "Snow", ar: "ثلج" },
  "brouillard": { fr: "Brouillard", en: "Fog", ar: "ضباب" },
};

function translateWeather(description) {
  const found = weatherTranslations[description.toLowerCase()];
  if (found) {
    return `${found.fr} / ${found.en} / ${found.ar}`;
  }
  return description;
}

function WeatherCard({ weatherData }) {
  if (!weatherData) return null;

  const current = weatherData.list[0];
  const { temp } = current.main;
  const description = current.weather[0].description;
  const icon = current.weather[0].icon;

  return (
    <div className="weather-card">
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
        className="weather-icon"
      />
      <div className="weather-info">
        <p className="weather-temp">{Math.round(temp)}°C</p>
        <p className="weather-desc">{translateWeather(description)}</p>
      </div>
    </div>
  );
}

export default WeatherCard;