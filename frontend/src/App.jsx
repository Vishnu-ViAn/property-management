import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import PropertyForm from "./components/PropertyForm";
import PropertyList from "./components/PropertyList";

const API_URL = "http://localhost:3001/api/properties";

function App() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(API_URL);
      setProperties(data);
    } catch (err) {
      setError("Failed to load properties. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">
            WAVHZ Property Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track property valuation records
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <PropertyForm onPropertyAdded={fetchProperties} />
        <PropertyList
          properties={properties}
          loading={loading}
          error={error}
        />
      </main>
    </div>
  );
}

export default App;
