import { Suspense } from 'react'
import './App.css'
import Navbar from './components/common/Navbar'
import AppSection from './components/modules/AppSection'
import Header from './components/modules/Header'
import State from './components/modules/State'
import Loading from './components/common/Loading'
import { Link } from 'react-router'


function Home() {

  return (
    <Suspense fallback={<Loading />}>
      <Header />
      <State />
      <AppSection />
      <div className='w-72 mx-auto flex items-center justify-center my-5'>
        <Link to="/apps" className='w-full'>
          <button className='btn w-full bg-linear-to-r from-purple-600 to-purple-500 border-0'>Show All</button>
        </Link>
      </div>
    </Suspense>
  )
}

export default Home
