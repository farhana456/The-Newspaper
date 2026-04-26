
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import LatestNews from '../components/LatestNews'
import Navbar from '../components/Navbar'
import Left from '../components/Homies/Left'
import Right from '../components/Homies/Right'

function HomeLayout() {
  return (
    <div>
      <Header />
      <section className="mx-auto w-11/12 mt-5"><LatestNews /></section>
      <nav><Navbar /></nav>

      <main className="grid grid-cols-12 gap-4 mx-auto w-11/12 mt-5">
      <aside className="col-span-3"><Left/></aside>
      <section className="col-span-6 main-content font-bold">
      <Outlet />
      </section>
      <aside className="col-span-3"><Right/></aside>
      </main>
      
    </div>
  )
}

export default HomeLayout
