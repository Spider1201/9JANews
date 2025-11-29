import React from 'react'
import { FaShareAlt, FaFacebookF, FaTwitter } from 'react-icons/fa';
import { ImGooglePlus } from 'react-icons/im';
import { BsVimeo } from 'react-icons/bs';
import { TfiYoutube } from 'react-icons/tfi';
import { GiRss } from 'react-icons/gi';
import './widget.scss';

const Widget = () => {
  return (
    <div className='Widget'>

      <div className="top">
        <a>
          <img src="assets/ad-300x250-1.jpg" alt="" />
        </a>
      </div>

      <div className="center">
        <h2>Stay Connected</h2>
        <FaShareAlt className='icon' />
      </div>

      <div className="bottom">
        <ul className="nav">
          <li className='facebook'>
            <a>
              <span className="icon">
                <FaFacebookF
                  className="facebookicon"
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className="count">521</span>
              <span className="title">Likes</span>
            </a>
          </li>
          <li className='twitter'>
            <a>
              <span className="icon">
                <FaTwitter
                  className='twittericon'
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className='count'>3297</span>
              <span className='title'>Followers</span>
            </a>
          </li>
          <li className='googlePlus'>
            <a>
              <span className="icon">
                <ImGooglePlus
                  className='googleicon'
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className='count'>596282</span>
              <span className='title'>Followers</span>
            </a>
          </li>
          <li className='rss'>
            <a>
              <span className="icon">
                <GiRss
                  className='rssicon'
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className='count'>521</span>
              <span className='title'>Followers</span>
            </a>
          </li>
          <li className='vimeo'>
            <a>
              <span className="icon">
                <BsVimeo
                  className='vimeoicon'
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className='count'>3297</span>
              <span className='title'>Followers</span>
            </a>
          </li>
          <li className='youtube'>
            <a>
              <span className="icon">
                <TfiYoutube
                  className='youtricon'
                  style={{ fontSize: "25px" }}
                />
              </span>
              <span className='count'>329227</span>
              <span className='title'>Followers</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Widget