import React from 'react'
import './mainBodyFour.scss'
import { Entertainment, Politics } from '../../category'
import StyleOne from '../styleOne/StyleOne'
import StyleTwo from '../styleTwo/StyleTwo'
import StyleThree from '../styleThree/StyleThree'

const  MainBodyFour = ({EntertainmentRef}) => {
  return (
    <div className='mainBodyFour'>
        <div className="mainBodyFourWrapper">
            <div className="styleOne1">
                <StyleTwo {...Politics}/>
            </div>
            <div className="styleTwo2">
                <StyleOne ref={EntertainmentRef} {...Entertainment}/>
            </div>
            <div className="styleThree3">
                <StyleThree/>
            </div>
        </div>
    </div>
  )
}

export default MainBodyFour