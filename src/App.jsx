import React, {useRef} from 'react'
import {motion, useScroll, useTransform } from 'framer-motion'

const App = () => {
  const containerRef=useRef(null)
  const {scrollYProgress}=useScroll({
    target:containerRef,
    offset:["start end", "end start"],
  })
  return (
    <div className='bg-[#14161b] w-full h-screen flex items-center justify-center'>
        <div ref={containerRef} className='h-[70vh] w-[600px]  p-4 m-10 bg-white  flex flex-col items-start '>
            <div className='mb-3 h-1/4'>
                <h1 className='font-bold text-xl font-gray-200 '>What We Build, <br />We Build Right</h1>
            </div>

            <div  className='w-full relative flex-1 text-white '>
             {cards.map((item,i)=>{
              const x=useTransform(scrollYProgress, [0,1],[0,(-300+i*150)])
              return(
                <motion.div key={item.id} style={x}  className={`w-3/4 h-56 absolute bottom-4  rounded-lg p-3 shadow-lg 
                ${i === 0 ? "bg-red-500 left-0 z-30" : ""}
                ${i === 1 ? "bg-cyan-300 right-14 z-20 " : ""}
                ${i === 2 ? "bg-blue-950 right-0 z-10 " : ""}
                `} >
                    <h2 className='text-xl font-semibold'>{item.title}</h2>
                    <p className='w-3/4 absolute bottom-3'>{item.para}</p>
                </motion.div>
              )
})}
            </div>
        </div>
    </div>
  )
}

export default App

const cards=[
    {id:1, title:"Custom Web Applications",para:"From dashbord to platform,we buld scalable, secure, and fully tailored web solutions that power your business forward"},
    {id:2, title:"Mobile AppDevelopment" , para:" User-first mobile apps built with performance and usability in mind-- for iOS, android, or cross-platform."},
    {id:3,title:"UI/UX & Product Design", para:"We design digital experiences that fell a good as they look--intutive,elegent,and built for conversion"},
    ]