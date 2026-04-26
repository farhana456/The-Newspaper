import logo from '../assets/logo.png'
import {format} from 'date-fns'

function Header() {
  return (
    <div className="flex flex-col items-center justify-center">
      <img className="mx-auto w-[400px] py-6" src={logo} alt="Logo" />
         <p className="text-accent">Journalism Without Fear or Favour</p>
         <p className="text-neutral">{format(new Date(), "EEEE, MMMM do yyyy")}</p>
    </div>
  )
}

export default Header
