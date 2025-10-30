import { useState } from 'react';
import Num from './components/Num';

function App() {
  const [input, setInput] = useState('');
  const handle = (value) => {
    if (value === '=') {
      try {
        setInput(eval(input));
      } catch (error) {
        setInput(error);
      }
    } else if (value === 'C') {
      setInput('');
    } else if (value === '%') {
      setInput();
    } else {
      setInput(input + value);
    }
  };
  return (
    <>
      <div className="bg-gray-500 h-screen flex justify-center items-center text-white">
        <div className="bg-gray-800 rounded-lg py-5 px-4 shadow-2xl ">
          <div className="bg-black p-4 text-right mb-4 text-2xl rounded-t-lg font-mono">
            {input || '0'}
          </div>
          <div className="grid grid-cols-4 gap-2 ">
            {[
              '0',
              '1',
              '2',
              '/',
              '3',
              '4',
              '5',
              '*',
              '6',
              '7',
              '8',
              '+',
              '9',
              'C',
              '=',
              '-',
              '(',
              ')',
              '.',
              '%',
            ].map((btn) => (
              <Num key={btn} label={btn} onClick={handle} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
