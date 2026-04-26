import React from 'react'
import swimming from '../../assets/swimming.png'
import class1 from '../../assets/class.png'
import playing from '../../assets/playground.png'

function Qzone() {
  return (
    <div className="bg-gray-200 p-4 rounded-lg">
        <h2 className="text-Black font-bold mb-4">Q-Zone</h2>
     <div>
        <img src={swimming} alt="Swimming" className="mb-4" />
        <img src={class1} alt="Class" className="mb-4" />
        <img src={playing} alt="Playing" className="mb-4" />
     </div>
    </div>
  )
}

export default Qzone
