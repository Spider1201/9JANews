     import React, { useState } from 'react'
import "./navbar.scss"
import { MdLocationOn, MdOutlinePersonOutline, MdRssFeed } from 'react-icons/md'
import { WiDayCloudy } from 'react-icons/wi'
import { BiCalendar } from 'react-icons/bi'
import { MdOutlineLanguage } from 'react-icons/md'
import { RxCaretDown } from 'react-icons/rx'
import { RiFacebookFill } from 'react-icons/ri'
import { ImGooglePlus } from 'react-icons/im'
import { RiTwitterFill } from 'react-icons/ri'
import { FaYoutube } from 'react-icons/fa'
const Navbar = () => {
  const [dropDown, setDropdown] = useState(false);
  
  const handleDropDown = (e) => {
    setDropdown(!dropDown);
  }
  const today = new Date();

  const day = today.toLocaleDateString("en-NG", { weekday: "long" });
  const month = today.toLocaleDateString("en-NG", { month: "long" });
  const date = today.getDate()
  const year = today.getFullYear();

  return (
    <div className='navbar'>
      <div className='navbarContainer'>
        <div className="left">
          <div className="item">
            <MdLocationOn style={{ fontSize: "18px" }} />
            <span>Lagos, Nigeria</span>
          </div>
          <div className="item">
            <WiDayCloudy style={{ fontSize: "18px" }} />
            <span>29°c</span>
          </div>
          <div className="item">
            <BiCalendar style={{ fontSize: "18px" }} />
            <span>{day},{date} {month} {year}</span>
          </div>

        </div>

        <div className="right">
          <div className="item">
            <MdOutlinePersonOutline style={{ fontSize: "18px" }} />
            <span>Login/Register</span>
          </div>
          <div className="item" onClick={handleDropDown} style={{ cursor: "pointer" }}>
            <MdOutlineLanguage style={{ fontSize: "18px" }} />
            <span>English</span>
            <RxCaretDown style={{ fontSize: "18px" }} />
          </div>

          <div className="icons">
            <RiFacebookFill style={{ fontSize: "18px" }} />
            <RiTwitterFill style={{ fontSize: "18px" }} />
            <ImGooglePlus style={{ fontSize: "18px" }} />
            <MdRssFeed style={{ fontSize: "18px" }} />
            <FaYoutube style={{ fontSize: "18px" }} />
          </div>

        {dropDown && 
          <ul className='dropDownMenu'>
            <li>
              <a href="">English</a>
            </li>
            <li>
              <a href="">Spanish</a>
            </li>
            <li>
              <a href="">French</a>
            </li>
          </ul>
        }
        </div>
      </div>
    </div>
  )
}

export default Navbar