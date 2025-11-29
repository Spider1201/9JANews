import React from 'react'
import "./mainBodyThree.scss"
import {HealthFitness, LifeStyle } from '../../category'
import StyleOne from '../styleOne/StyleOne'
import StyleTwo from '../styleTwo/StyleTwo'

const MianBodyThree = ({LifeStyleRef}) => {
    return (
        <div className='mainBodyThree'>
            <div className="mainBodyThreeWrapper">

                <div className="item">
                    <StyleOne {...HealthFitness}/>
                </div>
                <div className="item">
                    <StyleTwo ref={LifeStyleRef} {...LifeStyle} />
                </div>
                <div className="item"></div>
            </div>

        </div>
    )
}

export default MianBodyThree