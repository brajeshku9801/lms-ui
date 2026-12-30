import { useState, useContext } from "react"
import { Link, Outlet, useLocation, Navigate} from "react-router-dom"
import Context from "./lib/context"
import { message } from "antd"
import axios from "axios"
import useSWR from 'swr'
import { fetcher, http } from "./lib/http_request"

const User = () => {

    const [open, setOpen] = useState(false)
    const location = useLocation()
    const {user, userErr} = useContext(Context)

    useSWR('/auth/refresh-token', fetcher, {refreshInterval: 13*60*1000})

    const logout = async () => {
        try{
            const isLogout = confirm('You want to logout ?')

            if(!isLogout){
                return
            }

            const {data} = await axios.post('http://localhost:8080/auth/logout')
            message.success(data.message)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const uploadPic = async (e) => {
        try{
            const file = e.target.files[0]
            
            const formdata = new FormData()
            formdata.append('pic', file)

            const {data} = await http.put(`/auth/upload-picture/${user.id}`, formdata)
            message.success(data.message)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const btn_menu = [
        {
            label: 'Dashboard',
            icon: "ri-dashboard-line",
            url: "/user/dashboard"
        },
        {
            label: 'Courses',
            icon: "ri-book-open-line",
            url: "/user/courses"
        },
        {
            label: 'ClassRoom',
            icon: 'ri-video-on-line',
            url: '/user/class-room'
        },
        {
            label: 'Settings',
            icon: "ri-settings-5-line",
            url: "/user/settings"
        }
    ] 

    if(userErr)
        return <Navigate to="/login" replace />

    if(user.role !== 'user' && user.role !== 'admin')
        return <Navigate to="/" replace />

    if(location.pathname === '/user')
        return <Navigate to="/user/dashboard" replace />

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

                            <button className="w-[100px] h-[100px] border border-gray-200 rounded-full overflow-hidden relative">
                                <input type="file" accept="image/*" className="w-full h-full rounded-full absolute top-0 left-0 z-1 opacity-0" onChange={uploadPic} />

                                {
                                    !user.picture ?  <i className="ri-user-line text-white text-6xl absolute" style={{
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)'
                                }}></i> : <img src={user.picture} alt={user.fullname} />
                                }
                                
                            </button>
                            <h2>User</h2>
                            <p>user@gmail.com</p>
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
                        <button className="flex items-center justify-center w-10 h-10 border border-[#B3B5E9] rounded-full p-2 cursor-pointer text-white font-medium" onClick={logout}>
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