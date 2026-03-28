'use client'
import {useEffect, useState} from 'react'
import { useRouter } from 'next/navigation'

const DialLayout = ({children}: any) => {
    const router = useRouter()

    const [value,setValue] = useState<string>('')
    const [keyboard,setKeyboard] = useState<boolean>(true)

    ////////////////////////////////////
    useEffect(() => {
        setKeyboard(true)
    },[])
    ////////////////////////////////////
    const addValue = (num:string) => {
        setValue(prev => prev + num)
    }
    ////////////////////////////////////
    const cutting = () => {
        setValue(prev => prev.slice(0,-1))
    }
    ////////////////////////////////////
    const callHandle = () => {
        if (value === '*247#'){
            setKeyboard(false)
            router.push('/dial/bkash')
        }
    }
    
    return(
        <main className="px-3 py-3 bg-gray-600 h-full">
            {children}
            <div>
                
                
            </div>
            {keyboard && <div className="flex flex-col select-none gap-5 mt-95 bg-black px-10 pt-5 pb-5 rounded-2xl">

                <div className="outli text-white rounded-lg bg-gray-800 h-10 justify-center">
                    <input value={value} onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setValue(e.target.value)} className="py-1 rounded-xl text-white mb-8 text-2xl w-10/12 pl-3" type="text" />

                    <span onClick={cutting} className="fa fa-backspace text-3xl cursor-pointer"/>
                </div>

                <div className="grid grid-cols-3 text-center gap-3 rounded-2xl">
                    <span onClick={() => addValue('1')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">1</span>
                    
                    <span onClick={() => addValue('2')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">2</span>

                    <span onClick={() => addValue('3')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">3</span>

                    <span onClick={() => addValue('4')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">4</span>
                    
                    <span onClick={() => addValue('5')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">5</span>

                    <span onClick={() => addValue('6')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">6</span>

                    <span onClick={() => addValue('7')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">7</span>
                    
                    <span onClick={() => addValue('8')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">8</span>

                    <span onClick={() => addValue('9')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">9</span>

                    <span onClick={() => addValue('*')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">*</span>
                    
                    <span onClick={() => addValue('0')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">0</span>

                    <span onClick={() => addValue('#')} className="bg-cyan-500 py-2 px-4 text-white text-2xl font-bold rounded-full hover:bg-cyan-600 transition-all duration-200 cursor-pointer">#</span>

                </div>
                <div className="flex items-center justify-center">
                    <span onClick={callHandle} className="fa fa-phone bg-green-500 pl-5 pr-10 text-2xl rounded-full py-4 border-2 border-white cursor-pointer hover:bg-green-600 text-white"/>
                </div>
            </div>}
        </main>
    )
}
export default DialLayout;