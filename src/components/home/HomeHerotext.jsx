import React from 'react'
import Video from './Video'

const HomeHerotext = () => {
    return (
        <div className='font-[font1] text-white pt-3 text-center'>
            <div className='text-[9.5vw] uppercase leading-[8.5vw] '>
                The spark for
            </div>
            <div className='text-[9.5vw] uppercase leading-[8.5vw]  flex items-center justify-center '>
                all
                <div className='h-[8vw] w-[16vw] bg-red-900 rounded-full overflow-hidden'>
                    <Video  />
                </div>
                things
                </div>
            <div className='text-[9.5vw] uppercase leading-[8.5vw]'>creative</div>
        </div>
    )
}

export default HomeHerotext
