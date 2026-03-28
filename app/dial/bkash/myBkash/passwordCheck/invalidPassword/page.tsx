'use client'

const DefaultPage = () => {
    const cancel = () => {
        window.location.href='/dial'
    }
    return(
        <main className="h-screen">
            <div className="pt-70 px-10 text-white">
                {/* <h1 className="text-center text-xl text-blue-300 font-serif">Masum Software Lab</h1> */}
                <div className="pt-5">
                    <ol className="outli bg-gray-900 px-5 py-10 rounded-3xl border">
                        <div className="flex items-center gap-3">
                            <span className="fa fa-warning bg-red-700 py-2 pl-2 pr-6 rounded-full border"/>
                            <li>Invalid PIN</li>
                        </div>

                        <div className="flex gap-10 justify-center items-center pt-7">
                            <span onClick={cancel} className="bg-amber-600 px-7 py-1 rounded-2xl w-full text-center">Ok</span>
                        </div>
                    </ol>
                </div>
            </div>
        </main>
    )
}
export default DefaultPage;