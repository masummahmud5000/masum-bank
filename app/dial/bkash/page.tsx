'use client'
import { Chicle } from "next/font/google";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Dial = () => {
    const router = useRouter()
    //////////////////////////////////////////
    const [choice,setChoice] = useState<string>('')
    const [warning,setWarning] = useState<boolean>(false)
    //////////////////////////////////////////
    const choiceHandle = () => {
        if (choice === ''){
            setWarning(true)
            setTimeout(() => setWarning(false),2000)
        }else{
            console.log(typeof(choice))
            switch (choice){
                case '9':
                    router.push('/dial/bkash/myBkash')
                    break
                default:
                    router.push('/dial/bkash/default')                    
            }
        }

    }

    //////////////////////////////////////////
    const cancel = () => {
        router.push('/dial')
    }
    //////////////////////////////////////////
    
    return(
        <main className="h-screen text-white">
            <div className="pt-20 px-10">
                {/* <h1 className="text-center text-xl text-blue-300 font-serif">Masum Software Lab</h1> */}
                <div className="pt-5">
                    <ol className="outli bg-gray-900 px-5 py-10 rounded-3xl border">
                        bkash
                        <li>1. Send Money</li>
                        <li>2. Send Money to Non-bkash User</li>
                        <li>3. Mobile Recharge</li>
                        <li>4. Payment</li>
                        <li>5. Cash Out</li>
                        <li>6. Pay Bill</li>
                        <li>7. Microfinance</li>
                        <li>8. Download bkash App</li>
                        <li>9. My bkash</li>
                        <li>10. Reset PIN</li>

                        <input onChange={(e: React.ChangeEvent<HTMLInputElement>)=>
                            setChoice(e.target.value)} className={warning ? "choice mt-5 border border-red-600 py-1 px-3 rounded-lg min-w-full animate-[pulse_300ms_linear_infinite]" :
                             "choice mt-5 border border-blue-200 py-1 px-3 rounded-lg min-w-full"} type="text" placeholder="Choice..."/>

                        <div className="flex gap-13 justify-center items-center pt-7">
                            <span onClick={cancel} className="border px-7 py-1 rounded-2xl">Cancel</span>
                            <span onClick={choiceHandle} className="bg-green-600 px-8 py-1.5 rounded-2xl hover:bg-green-700">Send</span>
                        </div>
                    </ol>
                </div>
            </div>
        </main>
    )
}
export default Dial;