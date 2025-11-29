import React from 'react'
import HeadingTitle from "../headingTitle/HeadingTitle"
import "./audioVideo.scss"

const AudioVideo = () => {
  return (
    <div className="audioVideo">
        <div className="audioVideoWrapper">
            <HeadingTitle title={"Audio & Videos"}/>

            <div className="body">
                <div className="videoWrapper">
                    <video width="100%" controls autoPlay loop>
                        <source src="/assets/newUpdate.mp4" type="video/mp4"/>
                    </video>
                </div>
                <div className="listWrapper">
                    <div className="list">
                        <div className="item">
                        <div className="left">
                            <img src="assets/audio-video-02.jpg" alt="" />
                        </div>
                        <div className="right">
                            <ul className="nav">
                                <li>Cynthia</li>
                                <li>Nov 11 2025</li>
                            </ul>
                            <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, maiores accusamus.</h3>
                        </div>
                        </div>
                    </div>
                    <div className="list">
                        <div className="item">
                        <div className="left">
                            <img src="assets/audio-video-03.jpg" alt="" />
                        </div>
                        <div className="right">
                            <ul className="nav">
                                <li>Augusta A</li>
                                <li>Nov 14 2025</li>
                            </ul>
                            <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, maiores accusamus.</h3>
                        </div>
                        </div>
                    </div>
                    <div className="list">
                        <div className="item">
                        <div className="left">
                            <img src="assets/audio-video-03.jpg" alt="" />
                        </div>
                        <div className="right">
                            <ul className="nav">
                                <li>Kelvin</li>
                                <li>Nov 1 2025</li>
                            </ul>
                            <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, maiores accusamus.</h3>
                        </div>
                        </div>
                    </div>
                    <div className="list">
                        <div className="item">
                        <div className="left">
                            <img src="assets/audio-video-04.jpg" alt="" />
                        </div>
                        <div className="right">
                            <ul className="nav">
                                <li>Bakare M</li>
                                <li>Dec 10 2025</li>
                            </ul>
                            <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, maiores accusamus.</h3>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AudioVideo;