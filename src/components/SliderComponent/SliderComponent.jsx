import React from "react";
import { Image } from "antd";
import { WrapperSliderStyle } from "./style";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const SliderComponent = ({arrImages}) => {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true ,
        autoplaySpeed: 3000
    };

    return (
        <WrapperSliderStyle {...settings}>
            {arrImages.map((image) => {
                return (
                    <Image src={image} alt="slider" preview={false} width="100%" height="400px" style={{objectFit:"cover"}}/>
                )
            })}
        </WrapperSliderStyle>
    )
}

export default SliderComponent; 