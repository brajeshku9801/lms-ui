import { useState } from "react"
import { Link, Outlet, useLocation, Navigate} from "react-router-dom"

const User = () => {

    const [open, setOpen] = useState(false)
    const location = useLocation()

    const btn_menu = [
        {
            label: 'Dashboard',
            icon: "ri-dashboard-line",
            url: "/admin/dashboard"
        },
        {
            label: 'Courses',
            icon: "ri-book-open-line",
            url: "/admin/courses"
        },
        {
            label: 'Categories',
            icon: "ri-menu-search-line",
            url: "/admin/category"
        },
        {
            label: 'Settings',
            icon: "ri-settings-5-line",
            url: "/admin/settings"
        }
    ]

    if(location.pathname === '/admin')
        return <Navigate to="/admin/dashboard" replace /> 

    return(
        <div className="bg-gray-300 min-h-screen">
            <nav className="w-full py-2 px-8" style={{backgroundImage: 'linear-gradient(120deg, #a6c0fe 0%, #f68084 100%)'}}>

                {
                    open && 
                    <aside className="w-[280px] min-h-screen bg-black/80 absolute top-0 left-0 z-1 animate__animated animate__slideInLeft animate__faster">
                        <div className="w-full py-2 px-4 flex justify-between transform transition-transform duration-500 ease-in-out" style={{ 
                            backgroundImage: 'linear-gradient(120deg, #a6c0fe 0%, #f68084 100%)'
                            }}>
                            <img src="/images/logo.png" alt="logo" className="w-[120px]" />
                            <button onClick={()=> setOpen(false)}>
                                <i className="ri-close-circle-line text-lg font-medium text-rose-800 cursor-pointer"></i>
                            </button>
                        </div>

                        <div className="flex flex-col space-y-1 justify-center items-center pt-6 text-gray-200">
                            <button className="border border-gray-200 p-3 rounded-full">
                                <i className="ri-user-line text-white text-6xl"></i>
                            </button>
                            <h2>Admin</h2>
                            <p>admin@gmail.com</p>
                        </div>

                        <div className="flex flex-col text-white py-8 px-2 space-y-4">
                            {
                                btn_menu.map((item, index)=> (
                                    <Link to={item.url} key={index} className={`text-left px-4 py-2.5 cursor-pointer rounded-lg hover:bg-[linear-gradient(120deg,_#a6c0fe_0%,_#f68084_100%)] ${location.pathname === item.url && 'bg-[linear-gradient(120deg,_#a6c0fe_0%,_#f68084_100%)]'}`}>
                                        <i className={item.icon}></i> {item.label}
                                    </Link>
                                ))
                            }
                        </div>
                    </aside>
                }

                <div className="flex justify-between items-center">
                    <div>
                        <img src="/images/logo.png" alt="logo" className="w-[120px]" />
                    </div>

                    <div className="flex space-x-6">
                        <button className="flex items-center justify-center w-10 h-10 border border-[#B3B5E9] rounded-full p-2 cursor-pointer text-white font-medium">
                            <i className="ri-logout-circle-r-line"></i>
                        </button>

                        <button className="flex items-center justify-center w-10 h-10 border border-[#B3B5E9] rounded-full p-2 cursor-pointer text-white font-medium" onClick={()=> setOpen(!open)}>
                            <i className="ri-menu-3-fill"></i>
                        </button>
                    </div>
                </div>
            </nav>

            <div className="w-10/12 mx-auto bg-white border border-gray-300 shadow-lg rounded-lg p-8 mt-8">
                <Outlet />
            </div>
        </div>
    )
}

export default User