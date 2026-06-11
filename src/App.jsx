import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import Banner from './components/Banner'
import { useState , useEffect } from 'react'


function App() {
  const [count, setCount] = useState(0)
  const [show, setShow] = useState(false)
  const [product, setProduct] = useState(false)

  const [showImage, setShowImage] = useState(true)

  
  useEffect(() => {
    
    const timer = setTimeout(() => {
      setShowImage(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])
  return (
    <>
    {showImage && (
        <div className='w-full bg-gray-100 py-4 text-center'>
          <p className='text-xl text-gray-500 mb-2'>This image will disappear in 5 seconds</p>
          <img src={heroImg} alt="" className='mx-auto h-32' />
        </div>
      )}

      <div className='bg-white py-10 '>
        <button onClick={() => setShow(!show)} className='bg-black text-white rounded-lg px-4 py-2 block mx-auto'>dropdown</button>
      </div>
      {
        show ?
          <div className='mx-auto bg-black text-white pt-10 text-center w-80 rounded-xl mt-20'>
            <h1 className='text-2xl'>count : {count}</h1>
            <div className='mt-10 pb-2'>
              <button onClick={() => setCount(count + 1)} className='bg-pink-500 rounded-lg px-4 py-2'>increament</button>
              <button onClick={() => setCount(count - 1)} className='bg-pink-500 rounded-lg px-4 py-2 ml-2'>decreament</button>
            </div>
          </div>
          : null
      }
      <div>
      
      <NavBar product={product} setProduct={setProduct} />
      <Banner product={product} />
    </div>
    </>
  )
}

export default App
