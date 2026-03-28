'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Pin } from "@/app/_userService/userService"

const PasswordCheck = () => {
    const router = useRouter()
    ///////////////////////////////////////////////
    const [catchPin,setCatchPin] = useState<string>('')
    const [warning,setWarning] = useState<boolean>(false)
    ///////////////////////////////////////////////
    const calcel = () => {
        window.location.href='/dial'
    }
    ///////////////////////////////////////////////
    const choiceHandle = () => {
        let convertPin = Pin.toString()

        if(convertPin === catchPin){
            router.push('/dial/bkash/myBkash/passwordCheck/balanceShow')
        }else(
            router.push('/dial/bkash/myBkash/passwordCheck/invalidPassword')
        )
    }
    ///////////////////////////////////////////////
    return(
        <main className="h-screen text-white">
            <div className="pt-70 px-10">
                {/* <h1 className="text-center text-xl text-blue-300 font-serif">Masum Software Lab</h1> */}
                <div className="pt-5">
                    <ol className="outli bg-gray-900 px-5 py-10 rounded-3xl border">
                        bkash
                        <li>Enter PIN:</li>
                        <input onChange={(e: React.ChangeEvent<HTMLInputElement>)=>
                            setCatchPin(e.target.value)} className={warning ? "choice mt-5 border border-red-600 py-1 px-3 rounded-lg min-w-full animate-[pulse_300ms_linear_infinite]" :
                             "choice mt-5 border border-blue-200 py-1 px-3 rounded-lg min-w-full"} type="text" placeholder="Enter bkash pin"/>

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
export default PasswordCheck;