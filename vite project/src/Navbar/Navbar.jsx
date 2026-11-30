import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <>
       <div className="navbar bg-sky-600 px-12 shadow-sm">
  <div className="flex-1">
    <Link to={''} className="btn btn-ghost text-xl">daisyUI</Link>
  </div>
  <div className="flex gap-5  items-center ">
    <ul className="flex gap-5 text-xl" >
      <li><Link to={'/'} >Home</Link></li>
      <li><Link to={'About'} >About</Link></li>
      <li><Link to={'Hero'} >Hero</Link></li>
    </ul>
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
   
  </div>
</div>
    </>
  )
}

