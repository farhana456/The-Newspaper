import React,{Suspense} from 'react'
import Categories from '../Categories'

function Left() {
  return (
    <div>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Categories/>
      </Suspense>
    </div>
  )
}

export default Left
