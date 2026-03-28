'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

const MyBkash = () => {
    const router = useRouter()
    ///////////////////////////////////////////////
    const [choice,setChoice] = useState<string>('')
    const [warning,setWarning] = useState<boolean>(false)
    ///////////////////////////////////////////////
    const calcel = () => {
        window.location.href='/dial'
    }
    ///////////////////////////////////////////////
    const choiceHandle = () => {
        if (choice === ''){
            setWarning(true)
            setTimeout(() => setWarning(false),2000)
        }else{
            switch (choice){
                case '1':
                    router.push('/dial/bkash/myBkash/passwordCheck')
                    break
                case '0':
                    router.push('/dial/bkash')
                    break
                default:
                    router.push('/dial/bkash/default')                    
            }
        }

    }
    ///////////////////////////////////////////////
    return(
        <main className="h-screen text-white">
            <div className="pt-20 px-10">
                {/* <h1 className="text-center text-xl text-blue-300 font-serif">Masum Software Lab</h1> */}
                <div className="pt-5">
                    <ol className="outli bg-gray-900 px-5 py-10 rounded-3xl border">
                        bkash
                        <li>1. Check Balance</li>
                        <li>2. Request Statement</li>
                        <li>3. Change PIN</li>
                        <li>4. Priyo Number</li>
                        <li>5. Save Bill</li>
                        <li>6. Update MNP</li>
                        <li>7. Confirm iPhone Login</li>
                        <li>8. iPhone PIN Reset</li>
                        <li>9. Helpline</li>
                        <li>0. Main Menu</li>

                        <input onChange={(e: React.ChangeEvent<HTMLInputElement>)=>
                            setChoice(e.target.value)} className={warning ? "choice mt-5 border border-red-600 py-1 px-3 rounded-lg min-w-full animate-[pulse_300ms_linear_infinite]" :
                             "choice mt-5 border border-blue-200 py-1 px-3 rounded-lg min-w-full"} type="text" placeholder="Choice..."/>

                        <div className="flex gap-13 justify-center items-center pt-7">
                            <span onClick={calcel} className="border px-7 py-1 rounded-2xl">Cancel</span>
                            <span onClick={choiceHandle} className="bg-green-600 px-8 py-1.5 rounded-2xl hover:bg-green-700">Send</span>
                        </div>
                    </ol>
                </div>
            </div>
        </main>
    )
}
export default MyBkash;