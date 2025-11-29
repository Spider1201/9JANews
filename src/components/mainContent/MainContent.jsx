import React from 'react'
import './mainContent.scss'
import { MdFlashOn } from 'react-icons/md'

const MainContent = () => {
    return (
        <div className='mainContent'>
            <div className="col">
                <div className="row">
                    <img src="assets/Tinubu_Trump.jpg" alt="" />
                    <a className='cat'>Politics</a>
                    <a className='icon'>
                        <MdFlashOn style={{ fontSize: "20px" }} />
                    </a>

                    <div className='postInfo'>
                        <ul className="nav">
                            <li>Enoja Naglr</li>
                            <li>3 November 2025</li>
                        </ul>
                        <h3>Trump threatens to go into Nigeria 'guns-a-blazing' over attacks on Christians</h3>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="row">
                    <div className="col">
                        <div className="row">
                            <img src="assets/banner-02.jpg" alt="" />
                            <a className="cat">Travel</a>
                            <a className="icon"><MdFlashOn style={{ fontSize: "20px" }} /></a>

                            <div className='postInfo'>
                                <ul className="nav">
                                    <li>Molly Naglr</li>
                                    <li>10 January 2025</li>
                                </ul>
                                <h3>10 Best Beach in the World</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="row">
                            <img src="assets/Asuu_pic.jpg" alt="" />
                            <a className="cat">Education</a>
                            <a className="icon"><MdFlashOn style={{ fontSize: "20px" }} /></a>

                            <div className='postInfo'>
                                <ul className="nav">
                                    <li>Molly Naglr</li>
                                    <li>10 January 2025</li>
                                </ul>
                                <h3>FG Apoligizes to Nigerians as ASUU ends Strike</h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <img src="assets/banner-04.jpg" alt="" />
                    <a className="cat">Election</a>
                    <a className="icon"><MdFlashOn style={{ fontSize: "20px" }} /></a>

                    <div className='postInfo'> 
                        <ul className="nav">
                            <li>Molly Naglr</li>
                            <li>10 January 2025</li>
                        </ul>
                        <h3>Trump dismisses bad Election result by blaming his not being on ballot, shutdown</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainContent