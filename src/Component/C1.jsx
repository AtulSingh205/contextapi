import React, { useContext } from 'react'
import { CounterContext } from '../../../contex/src/context/Context'

const c1 = () => {
  const {a,seta,handelinc,handeldec}=useContext(CounterContext)
  return (
    <div>
      <div>
        <button className='bg-blue-600 h-12 w-12 rounded-full' onClick={handelinc}>+</button>
        {a}
        <button className='bg-red-600 h-12 w-12 rounded-full' onClick={handeldec}>-</button>
      </div>
      <input type='number' placeholder='enter a number' className='h-10 w-20 rounded-2xl border-2' onChange={(e)=>seta(Number(e.target.value))}></input>
    </div>
  )
}

export default c1
