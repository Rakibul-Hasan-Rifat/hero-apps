import { Suspense } from 'react'
import './App.css'
import Navbar from './components/common/Navbar'
import AppSection from './components/modules/AppSection'
import Header from './components/modules/Header'
import State from './components/modules/State'
import Loading from './components/common/Loading'


function App() {

  return (
    <Suspense fallback={<Loading />}>
      <Navbar />
      <Header />
      <State />
      <AppSection />
    </Suspense>
  )
}

export default App
