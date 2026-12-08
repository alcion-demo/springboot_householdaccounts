import { useState } from "react";
import { fetchHello } from "../../services/helloApi";

function ApiTestPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleTest = async () => {
    setIsLoading(true);
    setMessage("");
    setError("");

    try {
      const result = await fetchHello();
      setMessage(result);
    } catch (err) {
      setError("Backendとの通信に失敗しました。");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="text-lg font-bold">Backend通信テスト</h2>

      <button
        type="button"
        onClick={handleTest}
        disabled={isLoading}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isLoading ? "通信中..." : "Backendに接続"}
      </button>

      {message && (
        <p className="mt-4 text-green-600 dark:text-green-400">{message}</p>
      )}

      {error && <p className="mt-4 text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}

export default ApiTestPage;
