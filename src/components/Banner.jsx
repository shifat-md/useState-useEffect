import React from 'react';
import banner from '../assets/banner.jpg';
import shirt from "../assets/images.jpeg"
import { useState } from 'react'

const Banner = ({ product }) => {
    const [buy, setBuy] = useState(0)
    return (
        <>
            <div
                className='bg-cover bg-no-repeat bg-center w-full h-125' style={{ backgroundImage: `url(${banner})` }}>
                    <h1 className='text-5xl text-black text-center'>Here We Go!</h1>
                    {
                        product ?
                        <div className='block mx-auto pt-10 pb-4 mt-10 w-80 bg-white rounded-xl'>
                         <h2>added : {buy}</h2>
                        <img src={shirt} alt="" className='block mx-auto' />
                        <h1 className='text-black text-3xl text-center'>wanna buy?</h1>
                        <button onClick={() => setBuy(buy + 1)}  className='bg-black text-white rounded-lg px-4 py-2 block mx-auto mt-2'>buy</button>
                    </div>
                        :null
                    }
            </div>
            
        </>
    );
}

export default Banner;