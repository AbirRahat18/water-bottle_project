import { Suspense } from 'react'
import './App.css'
import Plural from './components/plural/plural'




const WaterBottlePromise=fetch("./bottle.json").then(res => res.json())

function App() {
  

  return (
    <>
  <h1>awesome Water bottle</h1>
  <div >
    <Suspense fallback={<h2>loading...</h2>}>
<Plural WaterBottlePromise={WaterBottlePromise}  ></Plural>
  </Suspense>
  </div>
    </>
  )
}

export default App
