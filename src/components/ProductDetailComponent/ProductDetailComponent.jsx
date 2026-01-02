import { Row,Col } from "antd";
import React from "react";
import { Image } from "antd";
import product from "../../assets/images/product.webp";
import smallProduct from "../../assets/images/smallProduct.webp";
import { WrapperStyleImage, WrapperStyleCol,WrapperInputNumber ,WrapperNameProduct, WrapperStyledTextSell, WrapperPriceTextProduct, WrapperPriceProduct, WrapperQuanlityProduct} from "./style";
import { StarFilled } from "@ant-design/icons"; 
import ButtonComponent from "../ButtonComponent/ButtonComponent";
import { PlusOutlined,MinusOutlined } from "@ant-design/icons";
import { InputNumber } from 'antd';


const ProductDetailComponent = () => {
    const onChange = () => {}
    return (
        <Row style={{padding:'16px', backgroundColor:'white',borderRadius:'4px'}}>
            <Col span={10} style={{borderRight:'1px solid #e5e5e5', paddingRight:'8px'}}>
                <Image src={product} alt="imageProduct" preview={false}/>
                <Row style={{paddingTop:'10px', justifyContent:'space-between'}}>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                    <WrapperStyleCol span={4}>
                        <WrapperStyleImage src={smallProduct} alt="imageSmallProduct" preview={false} />
                    </WrapperStyleCol>
                </Row>
            </Col>    
            <Col span={14} style={{paddingLeft:'10px'}}>
                <WrapperNameProduct>Bình Đun Siêu Tốc 2 Lớp Lock&Lock EJK738BLK (1.7L) - Hàng Chính Hãng</WrapperNameProduct>
                <StarFilled style={{fontSize:'12px', color:'orange'}}/>
                <StarFilled style={{fontSize:'12px', color:'orange'}}/>
                <StarFilled style={{fontSize:'12px', color:'orange'}}/>
                <WrapperStyledTextSell> | Da ban 100</WrapperStyledTextSell>
                <WrapperPriceProduct>
                    <WrapperPriceTextProduct>1.000.000d</WrapperPriceTextProduct>
                </WrapperPriceProduct>

                <div style={{margin:'10px 0 20px', borderTop:'1px solid #e5e5e5', borderBottom:'1px solid #e5e5e5', padding:'10px 0'}}>
                    <div style={{marginBottom:'10px'}}>Số lượng:</div>
                    <WrapperQuanlityProduct>
                        <button style={{border:'none', backgroundColor:'transparent'}}>
                            <PlusOutlined style={{color:'#000', fontSize:'15px'}}/>
                        </button>
                        <WrapperInputNumber min={1} max={10} defaultValue={1} onChange={onChange} size="small"/>
                        <button style={{border:'none', backgroundColor:'transparent'}}>
                            <MinusOutlined style={{color:'#000', fontSize:'15px'}}/>
                        </button>
                    </WrapperQuanlityProduct>
                </div>
                <div>
                    <ButtonComponent
                        bordered={false}
                        size={20}
                        styleButton={{
                            backgroundColor:'rgb(255,57,69)',
                            height:'48px',
                            width:'220px',
                        }}
                        textButton={"Mua"}
                        styleTextButton={{color:'white'}}
                    ></ButtonComponent>
                </div>
            </Col>    
        </Row>
    )
}

export default ProductDetailComponent; 