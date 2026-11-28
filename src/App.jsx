import React from 'react';
import Navbar from './components/Navbar';
import HomeDisplay from './components/HomeDisplay';

const App = () => {
  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-black text-white">
      <div className="w-full flex">
        <Navbar />
      </div>
      <div className='flex-1 min-h-0'>
      <HomeDisplay />
      </div>
    </div>
  );
};

export default App;
