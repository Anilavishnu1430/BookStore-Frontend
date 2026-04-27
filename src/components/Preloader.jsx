import React from 'react'

function Preloader() {
  return (
    <div>
     
      <div className='h-screen'>
        <img 
          src="https://i.pinimg.com/originals/39/70/fd/3970fd45f8264338153834f7ff18f4f0.gif" 
          alt="Loading..." width={'100%'}
          className="h-screen"
        />
      </div>
    </div>
  )
}

export default Preloader
