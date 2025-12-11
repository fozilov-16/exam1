import { NavLink, Outlet } from "react-router"

const Layout = () => {
  return (
    <div>
        <ul>
            <li>
                <NavLink to={"/redux"}>Redux</NavLink>
            </li>
            <li>
                <NavLink to={"/zustand"}>Zustand</NavLink>
            </li>
        </ul>
        <Outlet/>
    </div>
  )
}

export default Layout