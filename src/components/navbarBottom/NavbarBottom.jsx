import React, { useState } from 'react'
import './navbarBottom.scss'
import { MdKeyboardArrowDown, MdNavigateNext, MdVisibility, MdStarBorder, MdFlashOn, MdFavoriteBorder } from 'react-icons/md'
import { FaLongArrowAltLeft, FaLongArrowAltRight, FaSearch } from 'react-icons/fa'
import { HiViewGrid } from 'react-icons/hi'
const NavbarBottom = ({ scrollToWorldNews, scrollToTechnology, scrollToFinance, scrollToSport, scrollToLifeStyle, scrollToEntertainment }) => {
    const [fix, setFix] = useState(false);
    
    const [dropDownMenuOne, setDropDownMenuOne] = useState(false)
    const [dropDownMenuTwo, setDropDownMenuTwo] = useState(false)
    const [dropDownMenuThree, setDropDownMenuThree] = useState(false)

    const handleDropDownOne = (e) => {
        setDropDownMenuOne(!dropDownMenuOne)
        setDropDownMenuTwo(false)
        setDropDownMenuThree(false)
    }
    const handleDropDownTwo = (e) => {
        setDropDownMenuTwo(!dropDownMenuTwo)
        setDropDownMenuOne(false);
        setDropDownMenuThree(false);
    }
    const handleDropDownThree = (e) =>{
        setDropDownMenuThree(!dropDownMenuThree)
        setDropDownMenuOne(false);
        setDropDownMenuTwo(false);
    }
    const handleScroll = (e) =>{
        if(window.scrollY >= 200){
            setFix(true);
        }else{
            setFix(false)
        }
    };

    window.addEventListener("scroll", handleScroll)
    return (
        <div className={fix ? "navbarBottom fixed" : "navbarBottom"}>
            <div className="navbarBottomContainer">
                <div className="item" onClick={handleDropDownOne}>
                    <span>Home</span>
                    <MdKeyboardArrowDown style={{ fontSize: "20px" }} />
                    {dropDownMenuOne && (
                        <div className="dropdownMenu">
                            <span>
                                <a href="">Home Default</a>
                            </span>
                            <span className="active">
                                <a href="">Home Boxed</a>
                            </span>
                            <span>
                                <a href="">Home RTL</a>
                            </span>
                            <span>
                                <a href="">Home RTL Boxed</a>
                            </span>
                            <span>
                                <a href="">Home Versions</a>
                                <MdNavigateNext style={{ fontSize: "20px" }} />
                            </span>
                            <span>
                                <a href="">More Versions</a>
                                <MdNavigateNext style={{ fontSize: "20px" }} />
                            </span>
                        </div>
                    )}
                </div>
                <div className="item" onClick={handleDropDownTwo}>
                    <span onClick={scrollToWorldNews}>Worlds News</span>
                    <MdKeyboardArrowDown style={{ fontSize: "20px" }} />
                    {dropDownMenuTwo && (
                        <div className='dropDownMenu2'>
                            <div className='dropDownMenu2Wrapper'>
                                <div className='left'>
                                    <div className='item'>
                                        <span>All</span>
                                        <MdNavigateNext style={{ fontSize: "20px" }} />
                                    </div>
                                    <div className='item'>
                                        <span>Latin America</span>
                                        <MdNavigateNext className='fa' style={{ fontSize: "20px" }} />
                                    </div>
                                    <div className='item'>
                                        <span>Africa</span>
                                        <MdNavigateNext className='fa' style={{ fontSize: "20px" }} />
                                    </div>
                                    <div className='item'>
                                        <span>Middle East</span>
                                        <MdNavigateNext className='fa' style={{ fontSize: "20px" }} />
                                    </div>
                                    <div className='item'>
                                        <span>Europe</span>
                                        <MdNavigateNext className='fa' style={{ fontSize: "20px" }} />
                                    </div>
                                </div>
                                <div className='right'>
                                    <div className='rightTop'>
                                        <div className='item'>
                                            <div className='img'>
                                                <a className='thumb'>
                                                    <img src="assets/post-01.jpg" alt="" />
                                                </a>
                                                <a className='cat'>Beach</a>
                                                <a className='icon'>
                                                    <MdVisibility style={{ fontSize: "20px" }} />
                                                </a>
                                            </div>
                                            <a className='title'>
                                                It is a long established fact that a reader will be distracted by
                                            </a>
                                        </div>
                                        <div className='item'>
                                            <div className='img'>
                                                <a className='thumb'>
                                                    <img src="assets/post-02.jpg" alt="" />
                                                </a>
                                                <a className='cat'>News</a>
                                                <a className='icon'>
                                                    <MdStarBorder style={{ fontSize: "20px" }} />
                                                </a>
                                            </div>
                                            <a className='title'>
                                                It is a long established fact that a reader will be distracted by
                                            </a>
                                        </div>
                                        <div className='item'>
                                            <div className='img'>
                                                <a className='thumb'>
                                                    <img src="assets/post-03.jpg" alt="" />
                                                </a>
                                                <a className='cat'>Ice Hiking</a>
                                                <a className='icon'>
                                                    <MdFlashOn style={{ fontSize: "20px" }} />
                                                </a>
                                            </div>
                                            <a className='title'>
                                                It is a long established fact that a reader will be distracted by
                                            </a>
                                        </div>
                                        <div className='item'>
                                            <div className='img'>
                                                <a className='thumb'>
                                                    <img src="assets/post-04.jpg" alt="" />
                                                </a>
                                                <a className='cat'>Mountain</a>
                                                <a className='icon'>
                                                    <MdFavoriteBorder style={{ fontSize: "20px" }} />
                                                </a>
                                            </div>
                                            <a className='title'>
                                                It is a long established fact that a reader will be distracted by
                                            </a>
                                        </div>
                                    </div>
                                    <div className='rightBottom'>
                                        <a className='prev' title='Previous'>
                                            <FaLongArrowAltLeft style={{ fontSize: "18px" }} />
                                        </a>
                                        <a className='all' title='View All'>
                                            <HiViewGrid style={{ fontSize: "18px" }} />
                                        </a>
                                        <a className='next' title='Next'>
                                            <FaLongArrowAltRight style={{ fontSize: "18px" }} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="item">
                    <span>National</span>
                </div>
                <div className="item">
                    <span onClick={scrollToFinance}>Finiance</span>
                </div>
                <div className="item">
                    <span onClick={scrollToEntertainment}>Entertainment</span>
                </div>
                <div className="item">
                    <span onClick={scrollToLifeStyle}>Lifestyle</span>
                </div>
                <div className="item">
                    <span onClick={scrollToTechnology}>Technology</span>
                </div>

                <div className="item">
                    <span>Travel</span>
                    <MdKeyboardArrowDown style={{ fontSize: "20px" }} />
                </div>
                <div className="item">
                    <span onClick={scrollToSport}>Sport</span>
                </div>
                <div className="item" onClick={handleDropDownThree}>
                    <span>Category</span>
                    <MdKeyboardArrowDown style={{ fontSize: "20px" }} />

                    {dropDownMenuThree && (
                        <div className='dropDownMenu3'>
                            <div className='dropDownMenu3Wrapper'>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>World's News</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">US &amp; Canada</a>
                                            </li>
                                            <li>
                                                <a href="#">Europe</a>
                                            </li>
                                            <li>
                                                <a href="#">Africa</a>
                                            </li>
                                            <li>
                                                <a href="#">Asia</a>
                                            </li>
                                            <li>
                                                <a href="#">Middle East</a>
                                            </li>
                                            <li>
                                                <a href="#">Asia Pacific</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>Documentation</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">People &amp; Power</a>
                                            </li>
                                            <li>
                                                <a href="#">Rebel Education</a>
                                            </li>
                                            <li>
                                                <a href="#">Rewind</a>
                                            </li>
                                            <li>
                                                <a href="#">Fault Lines</a>
                                            </li>
                                            <li>
                                                <a href="#">News 360 Degree World's</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>Sports</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">Football</a>
                                            </li>
                                            <li>
                                                <a href="#">Cricket</a>
                                            </li>
                                            <li>
                                                <a href="#">Hocky</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>Movies</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">Nollywood</a>
                                            </li>
                                            <li>
                                                <a href="#">Hollywood</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>Business</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">9JA Business</a>
                                            </li>
                                            <li>
                                                <a href="#">Middle East Business</a>
                                            </li>
                                            <li>
                                                <a href="#">Europe Business</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='col'>
                                    <div className='item'>
                                        <a className='title'>Weather</a>
                                        <ul className='list'>
                                            <li>
                                                <a href="#">North Pole</a>
                                            </li>
                                            <li>
                                                <a href="#">South Pole</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="col">
                                    <div className="item">
                                        <a className="title">Health</a>
                                        <ul className="list">
                                            <li>
                                                <a href="#">Nigeria Health</a>
                                            </li>
                                            <li>
                                                <a href="#">Africa Poor Child Health</a>
                                            </li>
                                            <li>
                                                <a href="#">Health and Fitness</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="item">
                                        <a className="title">Humanities</a>
                                        <ul className="list">
                                            <li>
                                                <a href="#">Help For Boko-Haram Refugees</a>
                                            </li>
                                            <li>
                                                <a href="#">Help For African Children</a>
                                            </li>
                                            <li>
                                                <a href="#">Help For Libya Refugees</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="item">
                                        <a className="title">Animals</a>
                                        <ul className="list">
                                            <li>
                                                <a href="#">African Animals</a>
                                            </li>
                                            <li>
                                                <a href="#">Australian Animals</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="item">
                    <span>Pages</span>
                    <MdKeyboardArrowDown style={{ fontSize: "20px" }} />
                </div>
                <div className="item">
                    <FaSearch style={{ fontSize: "20px" }} />
                    <span></span>
                </div>
            </div>
        </div>
    )
}

export default NavbarBottom