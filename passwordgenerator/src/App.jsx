import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [password,setPassword]=useState('')
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)

  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(()=>{
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let pass=''
    if(numberAllowed){
      str+='0123456789'
    }

    if(charAllowed){
      str+="!@#$%^&*-_+=[]{}~`"
    }

    for(let i=1;i<=length;i++){
      let randomIndex = Math.floor(Math.random()*str.length+1)
      let p = str.charAt(randomIndex)
      pass+=p
      console.log(`i=${i},p=${p}`)
    }

    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])

  useEffect(()=>{
    passwordGenerator()
  }, [length,numberAllowed,charAllowed])

  const copyPasswordToClipboard = ()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  }

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input
            type="text"
            className="outline-none w-full py-1 px-3"
            placeholder='password'
            value={password}
            ref={passwordRef}
            readOnly
          />
          <button
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
            onClick={copyPasswordToClipboard}
          >copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              id="pass-len"
              type="range"
              min="6"
              max="100"
              className='cursor-pointer'
              value={length}
              onChange={(e)=>{setLength(e.target.value)}}
            />
            <label htmlFor="pass-len">Length({length})</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput" onChange={()=>{
                setNumberAllowed((prev)=>!prev)
                }} />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={()=>{
                setCharAllowed((prev)=>!prev)
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
