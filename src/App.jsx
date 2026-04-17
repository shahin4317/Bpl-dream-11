
import { Suspense } from 'react'
import './App.css'
import Banner from './components/Navbar/banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Players from './components/Navbar/Players/Players'


const fetchPlyer = async()=>{
  const res= await fetch('/data.json')
  return res.json();
}
function App() {
const playsersPromise = fetchPlyer()


  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
        <Players playsersPromise = {playsersPromise}></Players>
      </Suspense>
    </>
  )
}

export default App
