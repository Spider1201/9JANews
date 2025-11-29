import React from 'react'
import "./advert.scss"

const Advert = () => {
    return (
        <div className='advertTop'>
            <div className="advertTopContainer">
                <div className="left">
                    <a href="">
                        <img src="assets/newslogo.jpg" alt="9JANews" style={{width:"200px", height:"80px"}} />
                    </a>
                </div>
                <div className="right">
                <a href="">
                    <img src="assets/advertttt.gif" alt="Advert" />
                </a>
                </div>
            </div>
        </div>
    )
}

export default Advert