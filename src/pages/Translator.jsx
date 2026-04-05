import { useState } from "react";

function Translator() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("hi");

  const translateText = async () => {
    try {
      const response = await fetch(
        "https://google-api31.p.rapidapi.com/gtranslate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "google-api31.p.rapidapi.com",
            "x-rapidapi-key": "1df4b67a0dmsh61a1221ffdf2bcdp1a5529jsn6e6f9bc78d9f",
          },
          body: JSON.stringify({
            text: text,
            to: language,
            from_lang: "en",
          }),
        }
      );

      const data = await response.json();
      setTranslatedText(
        data.response || data.translated_text || data.translation || "No result"
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Text Translator 🌍
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea
          className="p-3 border rounded-lg h-40"
          placeholder="Enter text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <textarea
          className="p-3 border rounded-lg h-40"
          placeholder="Translated text..."
          value={translatedText}
          readOnly
        />
      </div>

      <div className="mt-4 flex justify-center">
        <select
          className="p-2 border rounded"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="hi">Hindi</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="te">Telugu</option>
          <option value="ta">Tamil</option>
        </select>
      </div>

      <div className="mt-4 flex justify-center">
        <button
          onClick={translateText}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg"
        >
          Translate
        </button>
      </div>
    </div>
  );
}

export default Translator;