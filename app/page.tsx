import Link from "next/link";

export default function Home() {
  return (
    <main className="px-7 py-10 bg-black h-screen text-white text-xl relative">
      <div className="outli flex gap-5 bg-emerald-700 px-5 py-2 items-center rounded-xl">
        <h1 className="fa fa-search"/>
        <input type="text" placeholder="Search Contact Number"/>
      </div>
      <h1 className="mt-7 text-sm">Resent Number</h1>

      {/* ////////////////////////////////////////////////// */}
      <div className="flex mt-10 gap-5">
        <h1 className="fa fa-user bg-fuchsia-600 pl-4 pr-11 py-5 border-2 border-amber-500 text-3xl rounded-full"/>
        <div>
          <h1>Masum Mahmud</h1>
          <h2 className="text-sm">08:35 am / 26-03-2026</h2>
          <h3 className="text-lg">Robi</h3>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-50 mt-5"/>
      {/* ////////////////////////////////////////////////// */}
      <div className="flex mt-10 gap-5">
        <h1 className="fa fa-user bg-blue-600 pl-4 pr-11 py-5 border-2 border-amber-500 text-3xl rounded-full"/>
        <div>
          <h1>Shakila</h1>
          <h2 className="text-sm">03:35 pm / 22-03-2026</h2>
          <h3 className="text-lg">Airtel</h3>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-50 mt-5"/>
      {/* ////////////////////////////////////////////////// */}
      <div className="flex mt-10 gap-5">
        <h1 className="fa fa-user bg-green-600 pl-4 pr-11 py-5 border-2 border-amber-500 text-3xl rounded-full"/>
        <div>
          <h1>Mia Khalifa</h1>
          <h2 className="text-sm">03:35 pm / 26-032026</h2>
          <h3 className="text-lg">Banglalink</h3>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-50 mt-5"/>
      {/* ////////////////////////////////////////////////// */}
      <div className="flex mt-10 gap-5">
        <h1 className="fa fa-user bg-red-600 pl-4 pr-11 py-5 border-2 border-amber-500 text-3xl rounded-full"/>
        <div>
          <h1>Alex Start</h1>
          <h2 className="text-sm">03:35 pm / 26-032026</h2>
          <h3 className="text-lg">Robi</h3>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-50 mt-5"/>

      <Link href='/dial' className="fa fa-phone bg-green-600 px-5 py-4 pr-10 text-2xl rounded-full border-2 absolute right-10 bottom-10"></Link>
    </main>
  )
}
