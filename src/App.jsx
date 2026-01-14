import { useState , useCallback , useEffect , useRef} from 'react'


export default function App() {
  const [length,setLenght] = useState(8)
  const [charAllowed,setCharAllowed] = useState(false)
  const [numAllowed,setNumAllowed] = useState(false)
  const [password,setPassword] = useState("")

  //useref Hook
  const passwordRef=useRef(null)

  const passwordGen = useCallback(()=>{
    let pass =""
    let str ="ABCDCFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuwxyz"
    if(numAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+=?~"

    for (let i = 1 ; i <= length; i++){
     let char = Math.floor((Math.random()*str.length+1))
     pass += str.charAt(char)
    }

    setPassword(pass)

  },[length, charAllowed,numAllowed,setPassword])

  const copyPasswordClip = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{passwordGen()},[length,charAllowed,numAllowed,passwordGen])

  return(
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 py-3 text-orange-500 bg-gray-800'>
      <h1 className=' text-white  my-3 text-center'>
        Password generator
      </h1>
      <div className='bg-white flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" 
        value={password} 
        className='outline-none w-full py-1 px-3'
        placeholder='Password'
        readOnly
        ref={passwordRef}
        
        />
        <button 
        onClick={copyPasswordClip} className='oultine bg-blue-400 cursor-pointer hover:bg-blue-900 text-white px-3 py-0.5 shrink-0'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1 '>
          <input 
          type="range" 
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e)=>{setLenght(e.target.value)}}
          />
          <label>Lenght:{length} </label>
        </div>

        <div className='"flex items-center gap-x-1'>
        <input type="checkbox"
        defaultChecked={numAllowed}
        id='numberInput'
        onChange={()=>{setNumAllowed((prev)=>!prev)}}
        
        />
        <label>Number</label>
        </div>

        <div className='"flex items-center gap-x-1'>
        <input type="checkbox"
        defaultChecked={charAllowed}
        id='characterInput'
        onChange={()=>{setCharAllowed((prev)=>!prev)}}
        
        />
        <label>Character</label>
        </div>
      </div>

    </div>
  )
}
