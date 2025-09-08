import React, { createContext } from 'react'
import { useState } from 'react'
export const Coutercontext = createContext()
const counter = (prop) => {
    const[a,seta]=useState(0)
    let handelinc =()=>{
      seta((prev)=>prev+1)
    }
    let handeldec = ()=>[
      seta((prev)=>prev-1)
    ]
  return (
    <div>
      <Coutercontext.Provider value={{a,seta,handelinc,handeldec}}>
        {prop.children}
      </Coutercontext.Provider>
    </div>
  )
}

export default counter
