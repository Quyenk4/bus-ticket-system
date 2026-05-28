import React, { useEffect, useState } from 'react';
import { checkHealth } from '../services/health';

const Home = () => {
  const [status, setStatus] = useState('Checking...');
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    checkHealth()
      .then((res) => {
        if (res.success) {
          setStatus('Backend: Online');
          setIsOnline(true);
        } else {
          setStatus('Backend: Offline');
          setIsOnline(false);
        }
      })
      .catch(() => {
        setStatus('Backend: Offline');
        setIsOnline(false);
      });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-white">
      <h1 className={`text-4xl font-bold ${isOnline ? 'text-blue-600' : 'text-red-600'}`}>
        {status}
      </h1>
      <p className="mt-4 text-gray-600">Bus Ticket System - Core Initialization</p>
    </div>
  );
};

export default Home;
