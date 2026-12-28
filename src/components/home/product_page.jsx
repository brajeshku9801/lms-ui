import { useContext } from "react"
import Context from "../lib/context"
import { useParams, Navigate, useNavigate, replace } from "react-router-dom"
import { useRazorpay } from "react-razorpay"
import axios from "axios"

const ProductPage = () => {

    const {product, user} = useContext(Context)
    const {Razorpay} = useRazorpay()
    const {slug} = useParams()
    const navigate = useNavigate()
    

    const handlePayment = async () => {
        try{
            if(!user){
                return navigate('/login', replace)
            }

            const {data} = await axios.get('http://localhost:8080/payment')
            console.log(data)

            const option = {
                key: data.notes.key_id,
                amount: data.amount, // Amount in paise
                currency: data.currency,
                name: "CodeOtt",
                image: "https://instasize.com/api/image/cbf1e70db48fa49309c904bb04f1e0ee18a19a933a272c16a8504d007e15eb81.png",
                description: product.title,
                order_id: data.order_id, 
                handler: (response) => {
                    console.log(response);
                    alert("Payment Successful!");
                },
                prefill: {
                    name: user.fullname,
                    email: user.email,
                    contact: user.mobile,
                },
                theme: {
                    color: "#F37254",
                }
            }

            const rzp = new Razorpay(option)
            rzp.open()
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }
    
    if(!product)
        return <Navigate to='/' replace />

    return(
        <div className="bg-gray-300 w-6/12 min-h-screen rounded-lg shadow-lg border border-gray-300 mx-auto my-16 p-8">

            <h1 className="capitalize text-2xl">{slug.split('-').join(' ')}</h1>

            <img src={product.url} alt="thumbnail" width="100%" className="my-6 rounded-lg" />

            <div className='flex space-x-3 my-2'>
                <label>₹ {(product.price - (product.price * product.disocunt) / 100).toFixed(2)}</label>
                <del>₹ {product.price}</del>
                <label className='text-indigo-600'>{product.disocunt}%</label>
            </div>

            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sunt incidunt eligendi inventore, perferendis iusto totam voluptas, veritatis fugit minima nam voluptatem! Id, iure esse possimus optio laudantium cumque at aspernatur.</p>

            <button type="button" className="bg-rose-600 text-white font-medium cursor-pointer rounded-lg shadow-sm px-6 py-2.5 my-6" onClick={handlePayment}>Buy now</button>
        </div>
    )
}

export default ProductPage