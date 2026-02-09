'use client';

import { useState } from 'react';
import GraftcodeExample from '../components/GraftcodeExample';

export default function Home() {
  const [message, setMessage] = useState('');
  const [serverInfo, setServerInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const callHelloWorld = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/hello');
      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.error('Error calling backend:', error);
      setMessage('Error connecting to backend');
    }
    setLoading(false);
  };

  const getServerInfo = async () => {
    setLoading(true);
    try {
      // This will be replaced with Graftcode integration
      const response = await fetch('/api/info');
      const data = await response.json();
      setServerInfo(data);
    } catch (error) {
      console.error('Error getting server info:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Graftcode Integration Demo
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Traditional API Calls (Placeholder)
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={callHelloWorld}
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
              >
                {loading ? 'Loading...' : 'Say Hello'}
              </button>
              
              <button
                onClick={getServerInfo}
                disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
              >
                {loading ? 'Loading...' : 'Get Server Info'}
              </button>
            </div>

            {message && (
              <div className="mt-4 p-4 bg-blue-100 rounded-lg">
                <p className="text-blue-800 font-semibold">{message}</p>
              </div>
            )}

            {serverInfo && (
              <div className="mt-4 p-4 bg-green-100 rounded-lg">
                <h3 className="text-green-800 font-semibold mb-2">Server Info:</h3>
                <pre className="text-sm text-green-700 whitespace-pre-wrap">
                  {JSON.stringify(serverInfo, null, 2)}
                </pre>
              </div>
            )}
          </div>
          
          <div>
            <GraftcodeExample />
          </div>
        </div>
      </div>
    </div>
  );
}
