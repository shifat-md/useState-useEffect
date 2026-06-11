import React from 'react'
import Logo from "../assets/vite.svg"


const NavBar = ({ product, setProduct }) => {
    
    return (
        <>
            <nav className='bg-gray-600 text-white py-5 '>
                <div className='container'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <img src={Logo} alt="" />
                        </div>
                        <ul className='flex gap-10 '>
                            <li className='hover:text-black transition-all ease-linear duration-300'>Home</li>
                            <a href="#"  onClick={() => setProduct(!product)}  ><li className='hover:text-black transition-all ease-linear duration-300'>Products</li></a>
                            <li className='hover:text-black transition-all ease-linear duration-300'>About</li>
                            <li className='hover:text-black transition-all ease-linear duration-300'>Contact</li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default NavBar