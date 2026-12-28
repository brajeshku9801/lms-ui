const Dashboard = () => {

    const arr = [
        {
            label: 'Report 1',
            url: '/images/report-1.svg'
        },
        {
            label: 'Report 2',
            url: '/images/report-2.svg'
        },
        {
            label: 'Report 3',
            url: '/images/report-3.svg'
        },
        {
            label: 'Report 4',
            url: '/images/report-4.svg'
        },
        {
            label: 'Report 5',
            url: '/images/report-5.svg'
        },
        {
            label: 'Report 6',
            url: '/images/report-6.svg'
        }
    ]

    return(
        <div className="grid grid-cols-3 gap-6 animate__animated animate__fadeIn">
            {
                arr.map((item, index) => (
                    <div key={index} className="flex border border-gray-500 shadow-lg py-4 px-2 items-center space-x-2 rounded-lg">
                    <img src={item.url} alt={item.label} className="w-[100px] h-[100px] object-contain p-2 border rounded-full" />

                    <div>
                        <h1 className="font-medium text-lg">{item.label}</h1>
                        <p className="">Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
                    </div>
                </div>
            ))
            }
        </div>
    )
}

export default Dashboard