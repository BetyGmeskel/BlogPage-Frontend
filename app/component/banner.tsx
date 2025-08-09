
import React from 'react'
import Image from 'next/image'
import beach from './beach2.png'

const Banner = () => {
  return (
    <div>
      

     <div className='grid grid-cols-2 bg-gray-200'>  
      <div className='container2 w-[600]'>
              <div  className=' items-center h-[500px] bg-gray-200 width-{400}'>
                  <h2 className='text-black'>How to Spend the Perfect Day on Croatia`s Most Magical Island</h2>

                <div className=' w-[460px] bg-blueblack text-white flex bg-cover  ' >
                        <Image className='object-cover rounded-lg' src={beach}  width={500}  alt = "Beach Image"/>

                </div>
                    <p className='p-4 text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                      Eius repudiandae porro non quibusdam eum id unde nisi. Saepe ut, nam expedita quae et sit quia. 
                      Nisi asperiores explicabo sapiente odit Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                      Neque eos iure nulla vero odio et, asperiores commodi numquam, sapiente maiores repudiandae, itaque 
                      aliquid vel esse. Adipisci omnis et quo dolore.</p>

                </div>
         </div>




        <div>
              <div>
                    {/* <Image  src={} width={100} height={100} alt="Placeholder Image" /> */}
                    <p className='text-black'> jhon doe</p>
                    <button className='bg-red-500 text-white p-2 rounded-2xl pl-5 pr-5 cursor-pointer'>Follow</button>
              </div>

              <div>
                
                <p className= 'text-black'> Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
              </div>


        </div>
       
        
      </div>    
    </div>
  )
}

export default Banner
