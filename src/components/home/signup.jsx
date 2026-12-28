import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {message} from 'antd'

const Signup = () => {

    const emptyUser = {
        fullname: '',
        email: '',
        mobile: '',
        password: ''
    }

    const [user, setUser] = useState(emptyUser)
    const [type, setType] = useState(false)
    const [loader, setLoader] = useState(false)
    const navigate = useNavigate()

    const handleInput = (e) => {
        const input = e.target
        setUser({
            ...user,
            [input.name]: input.value
        })
    }

    const signup = async (e) => {
        try{
            e.preventDefault()
            setLoader(true)
            const {data} = await axios.post('http://localhost:8080/auth/signup', user)

            message.success(data.message)
            e.target.reset()

            setTimeout(()=> {
                navigate('/login')
            }, 2000)
        }
        catch(err){
            message.error(err.message)
        }
        finally{
            setLoader(false)
        }
    }

    return (
        <div className="p-8 lg:w-5/12 w-full mx-auto bg-white border border-gray-200 rounded-lg my-8 animate__animated animate__pulse">
            <form className='space-y-5' onSubmit={signup}>
                <div className='flex flex-col gap-1'>
                    <label className='text-gray-700 monospace text-lg'>Fullname <b className='text-rose-600 font-bold'>*</b></label>
                    <input required type='text' placeholder='Enter your name' name='fullname' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInput} />
                </div>

                <div className='flex flex-col gap-1'>
                    <label className='text-gray-700 monospace text-lg'>Email <b className='text-rose-600 font-bold'>*</b></label>
                    <input required type='email' placeholder='example@gmail.com' name='email' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInput} />
                </div>

                <div className='flex flex-col gap-1'>
                    <label className='text-gray-700 monospace text-lg'>Mobile <b className='text-rose-600 font-bold'>*</b></label>
                    <input required type='number' placeholder='+91' name='mobile' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInput} />
                </div>

                <div className='flex flex-col gap-1 relative mb-8'>
                    <label className='text-gray-700 monospace text-lg'>Password <b className='text-rose-600 font-bold'>*</b></label>

                    <input required type={type ? 'text' : 'password'} placeholder='Enter your password' name='password' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInput} />

                    <button type="button" className="absolute z-[1] top-10 right-3 cursor-pointer" onClick={() => setType(!type)}>
                        {
                            type ? <i className="ri-eye-line"></i> : <i className="ri-eye-off-line"></i>
                        }
                    </button>
                </div>

                {
                    loader ? <button disabled type="button" className='bg-[#d2d2d2] text-black cursor-pointer rounded-lg py-2.5 w-full'>loading..</button> : <button type="submit" className='bg-[#AF41FE] text-white cursor-pointer rounded-lg py-2.5 w-full'>Signup</button>
                }

                <p className="text-right">Have you an account ? <a href="/login" className="text-indigo-600 cursor-pointer font-semibold">Login</a></p>
            </form>
        </div>
    )
}

export default Signup