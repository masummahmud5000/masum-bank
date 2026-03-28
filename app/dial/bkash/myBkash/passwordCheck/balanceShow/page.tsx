'use client'

import { Balance } from "@/app/_userService/userService"
import { useState } from "react"
import { useRouter } from "next/navigation"

const BalanceShow = () => {
    const router = useRouter()
    ///////////////////////////////
    const [choice,setChoice] = useState<string>('')
    const [warning,setWarning] = useState<boolean>(false)
    ///////////////////////////////
    let finalBalance = Balance.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })
    ///////////////////////////////
    const choiceHandle = () => {
        if (choice === ''){
            setWarning(true)
            setTimeout(() => setWarning(false),2000)
        }else{
            switch (choice){
                case '0':
                    router.push('/dial/bkash')
                    break
                default:
                    router.push('/dial/bkash/default')                    
            }
        }

    }
    ///////////////////////////////

    const cancel = () => {
        window.location.href='/dial'
    }
    return(
        <main className="h-screen">
            <div className="pt-70 px-10 text-white">
                <div className="pt-5">
                    <ol className="outli bg-gray-900 px-5 py-10 rounded-3xl border">
                        <li>bkash</li>
                        <li className="text-sm">Current balance Tk {finalBalance} Available</li>
                        <li className="text-lg">balance Tk {finalBalance}</li>
                        <li>0. Main Menu</li>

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
export default BalanceShow;