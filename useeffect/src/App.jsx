import { useEffect, useState } from 'react'

import './App.css'
import Api from './Api';

function App() {
  // useEffect(() => {
  //   console.log("Welcome React")
  // }, [])
  // console.log("Welcome React")



  //count 

  //without dependency


  const [count, setCount] = useState(0)
  useEffect(() => {

    console.log("Rendered");

  })

  //Dependency arry with state



  const [counts, setCounts] = useState(0)
  useEffect(() => {

    console.log("Count Changed");

  }, [counts])


  // Timer 
  useEffect(() => {
    let timer = setInterval(() => {
      console.log("Running")
    }, 1000)

    return () => {
      clearInterval(timer)
    }

  }, [])

  const [name, setName] = useState("Kow")
  useEffect(() => {
    document.title = ` ${name}`
  }, [name])

  return (
    <>

      <div className="count">
        <h3>Dependency arry with state</h3>
        <h2>{counts}</h2>
        <button onClick={() => setCounts(counts + 1)}>Count Change</button>

      </div>
      <div className="count">
        <h3>without dependency</h3>
        <h2>{count}</h2>
        <button onClick={() => setCount(count + 1)}>Increment</button>

      </div>

      {/* <h1>React</h1> */}

      <h1>timer</h1>
      <div className="count">
        <h1>{name}</h1>
        <button onClick={() =>
          setName("Kowsalya")

        }>Chage Title</button>

      </div>

      <Api />

    </>
  )
}

export default App
