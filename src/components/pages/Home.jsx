import "../../App.css";
import { Suspense } from 'react';
import { Link } from 'react-router';
import State from '../modules/State';
import Header from '../modules/Header';
import Loading from '../common/Loading';
import AppSection from '../modules/AppSection';


function Home() {

  return (
    <Suspense fallback={<Loading />}>
      <Header />
      <State />
      <AppSection />
      <div className='w-72 mx-auto flex items-center justify-center px-2 py-5'>
        <Link to="/apps" className='w-full'>
          <button className='btn w-full bg-linear-to-r from-purple-600 to-purple-500 border-0'>Show All</button>
        </Link>
      </div>
    </Suspense>
  )
}

export default Home
