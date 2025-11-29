import React from 'react'
import './foodRecipe.scss'
import HeadingTitle from "../../components/headingTitle/HeadingTitle"
import BoxOption from '../boxOption/BoxOption'
import { Food } from "./../../category"
const FoodRecipe = () => {
  return (
    <div className='foodRecipe'>
        <div className="foodRecipeWrapper">
            <div className="itemLeft">
                <HeadingTitle title="Foods &amp; Recipes"/>
                <BoxOption {...Food} />
            </div>
            <div className="itemRight">
                <div className="itemRightWrapper">
                    <div className="advert1">
                        <a>
                            <img src="assets/ad-150x150-1.jpg" alt="Advert" />
                        </a>
                    </div>
                    <div className="advert2">
                        <a>
                            <img src="assets/ad-150x150-2.jpg" alt="Advert" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default FoodRecipe