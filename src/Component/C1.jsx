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
      <input type='number' placeholder='ente a number' className='h-10px w-20px rounded-2xl border-2'></input>
    </div>
  )
}

export default c1
