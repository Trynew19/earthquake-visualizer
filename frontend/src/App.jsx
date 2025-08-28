import React, { useEffect, useState } from 'react';
import MapView from './components/MapView';
import axios from 'axios';

export default function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://earthquakevisualizer-flxc--4000--96435430.local-credentialless.webcontainer.io/api/earthquakes')
      .then(res => setEarthquakes(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleSync = async () => {
    setLoading(true);
    await axios.get('https://earthquakevisualizer-flxc--4000--96435430.local-credentialless.webcontainer.io/api/earthquakes/sync');
    const { data } = await axios.get('https://earthquakevisualizer-flxc--4000--96435430.local-credentialless.webcontainer.io/api/earthquakes');
    setEarthquakes(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-blue-800 text-white p-4 text-xl font-bold">
        Earthquake Visualizer
        <button onClick={handleSync} className="ml-4 bg-blue-600 px-2 py-1 rounded">
          Sync Latest Data
        </button>
      </header>
      <main className="flex-1 flex">
        {loading ? <div className="m-auto text-lg">Loading...</div>
          : <MapView earthquakes={earthquakes} />}
      </main>
    </div>
  );
}
