import React from 'react'
import { Technology, WorldNews } from "../../category.js"
import StyleOne from '../styleOne/StyleOne.jsx'
import StyleTwo from '../styleTwo/StyleTwo.jsx'
import Widget from '../widget/Widget.jsx'
import './mainBody.scss'
import { FaRegEnvelopeOpen } from 'react-icons/fa'
import { RiSendPlaneFill } from 'react-icons/ri'

const MainBody = ({ worldNewsRef, TechnologyRef }) => {
    return (
        <div className='mainBody '>
            <div className="mainBodyWrapper">
                <div className="item">
                    <StyleOne ref={worldNewsRef} {...WorldNews} />
                </div>
                <div className="item">
                    <StyleTwo ref={TechnologyRef} {...Technology} />
                </div>
                <div className="item">
                    <Widget />
                </div>
            </div>

            <div className="advertMiddleWrapper">
                <div className="advert">
                    <a>
                        <img src="assets/advertttt.gif" alt="Advertisement" />
                    </a>
                </div>

                <div className="newsLetter">
                    <div className="top">
                        <h2>Get newsLetter</h2>
                        <FaRegEnvelopeOpen className='icon' />
                    </div>
                    <div className="bottom">
                        <div className="bottomWrapper">
                            <div className="content">
                                <p>Subscribe to our newsletter to get popular news and exclusive updates</p>
                            </div>
                            <form action="">
                                <div className="formInput">
                                    <input
                                        type="email" name='email' placeholder='E-mail Address' autoComplete='off' required
                                        className='formControl' />
                                    <button type='submit' className='button'>
                                        <RiSendPlaneFill style={{ fontSize: "25px" }} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainBody