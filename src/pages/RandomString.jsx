import { useState, useEffect, useCallback } from "react";

function RandomString() {
  const [randomText, setRandomText] = useState("");

  const generateRandomString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";

    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setRandomText(result);
  }, []);

  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">
        Random String Generator 🎲
      </h1>

      <div className="p-4 border rounded mb-4 text-lg">
        {randomText}
      </div>

      <button
        onClick={generateRandomString}
        className="bg-blue-500 text-white px-6 py-2 rounded"
      >
        Generate
      </button>
    </div>
  );
}

export default RandomString;