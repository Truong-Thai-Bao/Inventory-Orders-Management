import React from "react";
import TypeProduct from "../../components/TypeProduct/TypeProduct";
import { WrapperTypeProduct, WrapperButtonMore, WrapperProducts } from "./style";
import SliderComponent from "../../components/SliderComponent/SliderComponent"; 
import laptop from "../../assets/images/laptop.jpg";
import smartphone from "../../assets/images/smartphone.jpg";
import robot from "../../assets/images/robot.jpg";
import CardComoponent from "../../components/CardComponent/CardComponent";
import NavBarComponent from "../../components/NavBarComponent/NavBarComponent";
import { FaFontAwesome } from "react-icons/fa";




const HomePage = () => {
    const categoryList = ['TV', 'Laptop', 'Tablet', 'Smart Phone', 'Smart Watch'];
    return (
        <>
            <div style={{width:'1270px', margin:'0 auto'}}>
            <WrapperTypeProduct>
                {categoryList.map((item) => {
                    return (
                        <TypeProduct name={item} key={item}/>
                    )
                })}
            </WrapperTypeProduct>
            </div>
            <div className="body" style={{width:'100%',backgroundColor:'#efefef'}}>
                <div id="container" style={{backgroundColor:'#efefef', padding:'0 120px', height:'1000px',width:'1270px', margin:'0 auto'}}>
                <SliderComponent arrImages={[laptop, smartphone, robot]}/>
                <WrapperProducts>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                    <CardComoponent/>
                </WrapperProducts>
                <div style={{ width:'100%', display:'flex', justifyContent:'center', marginTop:'10px'}}>
                    <WrapperButtonMore textButton={'Xem thêm sản phẩm'}  type='outline' styleTextButton={{ fontWeight: '500px'}}
                    styleButton={{
                        border: '1px solid rgb(11,116,229)',
                        width:'240px', height:'38px',borderRadius:'4px'
                    }}/>
                </div>
            </div>
            </div>
        </>
    )
}

export default HomePage; 