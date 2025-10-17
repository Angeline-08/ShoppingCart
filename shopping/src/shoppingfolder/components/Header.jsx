import React, { Children } from 'react'

const Header = () => {
  return (
    <div className='headersection'>
        <div className='left'>
            <h6>SHOPPING MALL</h6>
        </div>

        <div className='center'>
            <ul>
                <li>Women</li>
                <li>Men</li>
                <li>Children</li>
                <li>Beauty</li>
                
            </ul>
        </div>
        <div className='search'>
            <input type="text" placeholder='Search..............'/>
        </div>
        <div className='right'>
            <div className='signin'>
                SignIN/SignUP
            </div>
            <div className='cart'>
                Cart
            </div>
        </div>

    </div>
  )
}

export default Header