import { useState, useContext } from "react";
import { message } from "antd";
import axios from "axios";
axios.defaults.withCredentials = true
import { useNavigate } from "react-router-dom";
import Context from "../lib/context";

const Login = () => {
    const [type, setType] = useState(false)
    const navigate = useNavigate()
    const {setUserErr} = useContext(Context)

    const login = async (e) => {
        try{
            e.preventDefault()

            const user = {
                email: e.target[0].value,
                password: e.target[1].value
            }

            const {data} = await axios.post('http://localhost:8080/auth/login', user)
            message.success(data.message) 

            e.target.reset()
            setUserErr(false)

            setTimeout(()=> {
                if(data.role === 'admin'){
                    navigate('/admin')
                    return
                }

                navigate('/user')
            }, 2000)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    return (
        <div className="p-8 lg:w-5/12 w-full mx-auto bg-white border border-gray-200 rounded-lg my-8 animate__animated animate__pulse">
            <form className='space-y-5' onSubmit={login}>

                <div className='flex flex-col gap-1'>
                    <label className='text-gray-700 monospace text-lg'>Email <b className='text-rose-600 font-bold'>*</b></label>
                    <input required type='email' placeholder='example@gmail.com' name='email' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' />
                </div>

                <div className='flex flex-col gap-1 relative mb-8'>
                    <label className='text-gray-700 monospace text-lg'>Password <b className='text-rose-600 font-bold'>*</b></label>

                    <input required type={type ? 'text' : 'password'} placeholder='Enter your password' name='password' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' />

                    <button type="button" className="absolute z-1 top-10 right-3 cursor-pointer" onClick={() => setType(!type)}>
                        {
                            type ? <i className="ri-eye-line"></i> : <i className="ri-eye-off-line"></i>
                        }
                    </button>
                </div>

                <button type="submit" className='bg-[#AF41FE] text-white cursor-pointer rounded-lg py-2.5 w-full'>Login</button>

                <p className="text-right">I have not an account ? <a href="/signup" className="text-indigo-600 cursor-pointer font-semibold">Signup</a></p>
            </form>
        </div>
    )
}

export default Login