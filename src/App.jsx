import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'


const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())

function App() {

  return (
    <>
      <h1>React on the go</h1>
      <Suspense fallback={<p>Waiting for countries...</p>}>
        <Countries countriesPromise={countriesPromise} />
      </Suspense>
    </>
  )
}

export default App
