'use client';

import { useState } from 'react';

// Example of how to import Graftcode auto-generated client services
// import { HelloWorldService } from '@graftcode/backend'; // Graftcode auto-generated client

export default function GraftcodeExample() {
  const [message, setMessage] = useState('');
  const [serverInfo, setServerInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const callHelloWorldWithGraftcode = async () => {
    setLoading(true);
    try {
      // Example of direct call using Graftcode
      // const service = new HelloWorldService();
      // const result = service.sayHello("Graftcode User");
      // setMessage(result);

      // For now, simulate the response
      setMessage("Hello, Graftcode User! (Simulated response)");
    } catch (error) {
      console.error('Error calling backend via Graftcode:', error);
      setMessage('Error connecting to backend via Graftcode');
    }
    setLoading(false);
  };

  const getServerInfoWithGraftcode = async () => {
    setLoading(true);
    try {
      // Example of direct call using Graftcode
      // const service = new HelloWorldService();
      // const info = service.getServerInfo();
      // setServerInfo(info);

      // For now, simulate the response
      const simulatedInfo = {
        name: "Graftcode Hello World Backend",
        version: "1.0.0",
        timestamp: new Date().toISOString(),
        runtime: "Node.js via Graftcode Gateway",
        graftcode: true
      };
      setServerInfo(simulatedInfo);
    } catch (error) {
      console.error('Error getting server info via Graftcode:', error);
    }
    setLoading(false);
  };

  return (
    <div className="mt-6 p-4 border-2 border-dashed border-gray-300 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Graftcode Integration Preview
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        This is an example of how the calls will work after setting up the Graftcode Gateway.
      </p>
      
      <div className="space-y-4">
        <button
          onClick={callHelloWorldWithGraftcode}
          disabled={loading}
          className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
        >
          {loading ? 'Loading...' : 'Call via Graftcode (Preview)'}
        </button>
        
        <button
          onClick={getServerInfoWithGraftcode}
          disabled={loading}
          className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
        >
          {loading ? 'Loading...' : 'Get Info via Graftcode (Preview)'}
        </button>
      </div>

      {message && (
        <div className="mt-4 p-4 bg-purple-100 rounded-lg">
          <p className="text-purple-800 font-semibold">{message}</p>
        </div>
      )}

      {serverInfo && (
        <div className="mt-4 p-4 bg-indigo-100 rounded-lg">
          <h4 className="text-indigo-800 font-semibold mb-2">Server Info (Graftcode):</h4>
          <pre className="text-sm text-indigo-700 whitespace-pre-wrap">
            {JSON.stringify(serverInfo, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}