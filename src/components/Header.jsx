import {Link } from "react-router-dom";


export default function Header() {
return(
    <>
    <header className="w-full h-32 bg-green-400 p-4 text-white shadow-md">
        <nav className="flex justify-between items-center max-w-6xl mx-auto">
            <h1 className="font-bold text-3xl">Code For Progress </h1>
            <section className="flex gap-6">
            <Link to= "/" className="hover:text-yellow-400 transition uppercase hover:underline">Landing
            </Link>
            <Link to= "/services" className="hover:text-yellow-400 transition uppercase">Services
            </Link>
            <Link to= "/home" className="hover:text-yellow-400 transition uppercase">Home
            </Link>
            
            
            
            </section>
        </nav>

    </header>
    
    </>
)
}