import React from "react";
import { StyleNameProduct } from "./style";
import { WrapperReportText,WrapperPriceText,WrapperDiscountText, WrapperCardStyle, WrapperImageStyle } from "./style";
import { StarFilled } from '@ant-design/icons';
import logo from "../../assets/images/logo.png";
import {WrapperStyledTextSell} from "../ProductDetailComponent/style";


const CardComoponent = () => {
    return (
        <WrapperCardStyle
            hoverable
            headStyle={{width:'200px', height:'200px'}}
            style={{ width: 200 }}
            bodyStyle={{padding:'10px'}}
            cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
        >
            <img src={logo} style={{
                width:'68px', height:'14px', position:'absolute', top:-1, left:-1,
                borderTopLeftRadius:'3px'
                }}/>
            <StyleNameProduct>Card product name</StyleNameProduct>
            <WrapperReportText>
                <span style={{marginRight:'4px'}}>
                    <span>4.56</span><StarFilled style={{fontSize:'12px', color:'orange'}}/>
                </span>
                <WrapperStyledTextSell> | Da ban 100</WrapperStyledTextSell>
            </WrapperReportText>
                <WrapperPriceText>
                    <span style={{marginRight:'8px'}}>1.000.000</span>
                    <WrapperDiscountText>
                        -5%
                    </WrapperDiscountText>
                </WrapperPriceText>
        </WrapperCardStyle>
    )
}

export default CardComoponent; 