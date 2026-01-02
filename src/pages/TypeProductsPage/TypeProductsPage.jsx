import React, { Fragment } from "react";
import NavBarComponent from "../../components/NavBarComponent/NavBarComponent";
import CardComponent from "../../components/CardComponent/CardComponent";
import { Row,Col } from "antd";
import { WrapperProducts, WrapperNavbar } from "./style";
import { Pagination } from "antd";

const TypeProductsPage = () => {
    const onChange = (pageNumber) => {};
    return (
        <div style={{width:'100%', backgroundColor:'#efefef'}} >
            <div style={{padding:'0 120px', margin:'0 auto'}}>
                <Row style={{flexWrap:'nowrap', paddingTop:'10px'}}>
                    <WrapperNavbar span={4}>
                        <NavBarComponent/>
                    </WrapperNavbar>
                    <Col span={20}>
                        <WrapperProducts span={20}>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                            <CardComponent/>
                        </WrapperProducts>
                        <div style={{display:'flex', justifyContent:'center', marginTop:'10px'}}>
                            <Pagination showQuickJumper total={100} onChange={onChange} style={{textAlign:'center', marginTop:'10px'}}/>
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    )
}

export default TypeProductsPage;