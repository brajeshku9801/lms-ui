import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense, useEffect, useState } from "react"
import Loading from "./components/loading"
import Context from './components/lib/context'
import axios from 'axios'
axios.defaults.withCredentials = true

const Home = lazy(()=>import('./components/home'))
const Login = lazy(()=>import('./components/home/login'))
const Signup = lazy(()=>import('./components/home/signup'))
const ProductPage = lazy(()=>import('./components/home/product_page'))

const termsConditions = lazy(()=>import('./components/conditions/terms&conditions'))
const RefundPolicy = lazy(()=>import('./components/conditions/refund-policy'))
const PrivacyPolicy = lazy(()=>import('./components/conditions/privacy-policy'))

const Admin = lazy(()=>import('./components/admin'))
const Dashboard = lazy(()=>import("./components/admin/dashboard"))
const Courses = lazy(()=>import("./components/admin/courses"))
const Category = lazy(()=>import("./components/admin/category"))
const Setings = lazy(()=>import('./components/admin/setting'))

const User = lazy(()=>import('./components/user'))
const UserDashboard = lazy(()=> import("./components/user/dashboard"))
const UserCourses = lazy(()=> import("./components/user/courses"))
const UserSetings = lazy(()=> import("./components/user/setting"))
const ClassRoom = lazy(()=> import("./components/user/class-room"))

const getSuspense = (Cmp) => {
    return (
        <Suspense fallback={<Loading />}>
            <Cmp />
        </Suspense>
    )
}

const App = () => {

    const [user, setUser] = useState(null)
    const [userErr, setUserErr] = useState(false)
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=> {
        session()
    }, [userErr, setUserErr])

    const session = async () => {
        try{
            setLoading(true)
            const {data} = await axios.get('http://localhost:8080/auth/session')
            setUser(data)
        }
        catch(err){

            if(err.response.status !== 200){
                setUserErr(true)
            }

            console.log(err.response ? err.response.data.message : err.message)
        }
        finally{
            setLoading(false)
        }
    }

    return(
        <BrowserRouter>
            <Context.Provider value={{product, setProduct, user, setUser, setUserErr, userErr, loading}}>
                <Routes>
                    <Route path="/" element={getSuspense(Home)}  />
                    <Route path="/login" element={getSuspense(Login)}  />
                    <Route path="/signup" element={getSuspense(Signup)}  />
                    <Route path="/product/:slug" element={getSuspense(ProductPage)}  />

                    <Route path="/term&conditions" element={getSuspense(termsConditions)}  />
                    <Route path="/refund-policy" element={getSuspense(RefundPolicy)}  />
                    <Route path="/privacy-policy" element={getSuspense(PrivacyPolicy)}  />

                    <Route path="/admin" element={getSuspense(Admin)}>
                        <Route path="dashboard" element={getSuspense(Dashboard)} />
                        <Route path="courses" element={getSuspense(Courses)} />
                        <Route path="category" element={getSuspense(Category)} />
                        <Route path="settings" element={getSuspense(Setings)} />
                    </Route>

                    <Route path="/user" element={getSuspense(User)}>
                        <Route path="dashboard" element={getSuspense(UserDashboard)} />
                        <Route path="courses" element={getSuspense(UserCourses)} />
                        <Route path="settings" element={getSuspense(UserSetings)} />
                        <Route path="class-room" element={getSuspense(ClassRoom)} />
                    </Route>

                    <Route path="*" element='404 page not found' />
                </Routes>
            </Context.Provider>
        </BrowserRouter>
    )
}

export default App