
const Courses = () => {

    return(
        <div className="animate__animated animate__fadeIn">

            <div className="grid grid-cols-3 gap-6">
                <div className="my-6 border border-gray-400 rounded-lg overflow-hidden">
                    <img src="/images/html.png" alt="html" className="w-full h-[200px] object-cover" />

                    <div className="px-4 space-x-3 my-4 font-medium">
                        <h1 className="text-gray-800 text-lg mb-4">Html tutorial</h1>
                        <label>₹ 499</label>
                        <del className="text-gray-500">₹ 799</del>
                        <span className="text-green-600">20%</span>
                    </div>

                    <div className="px-2 mb-4">
                        <button className="text-center py-2.5 rounded-lg w-full bg-violet-600 text-white cursor-pointer">Browse now</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Courses