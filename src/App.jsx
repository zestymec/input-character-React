import { useState } from 'react'
import './index.css'

function App() {
  const [text, setText] = useState("");
  const MaxLength = 200;
  const isNearLimit = text.length >= 180;

  return (
    <div className='bg-black w-screen h-screen flex items-center justify-center'>
      <div>
        <input 
          placeholder='Write something...' 
          type="text" 
          maxLength={MaxLength} 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          className="bg-white outline-none text-black p-2 rounded border-2 border-blue-500" 
        />
        
       
        <p className={`${isNearLimit ? 'text-red-600' : 'text-white'} mt-2`}>
          Characters remaining: {MaxLength - text.length}
        </p>
        
        <p className={`${isNearLimit ? 'text-red-600' : 'text-white'} mt-2`}>
          Total characters used: {text.length}
        </p>

        {text.length >= 180 && text.length < MaxLength && (
          <p className="text-orange-500 mt-2 font-bold">Near limit...</p>
        )}
        
        {text.length >= MaxLength && (
          <p className="text-red-600 mt-2 font-bold">Character limit reached!</p>
        )}
      </div>
    </div>
  )
}

export default App
