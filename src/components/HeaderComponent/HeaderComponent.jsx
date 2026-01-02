import React from "react";
import { Col, Input } from "antd";
import { WrapperHeader, WrapperHeaderAccount, WrapperTextHeader,WrapperTextHeaderSmall } from "./style";
import { UserOutlined,CaretDownOutlined,ShoppingCartOutlined } from '@ant-design/icons';
import { Badge } from "antd";

const HeaderComponent = () => {
    const { Search } = Input;
    return (
        <div style={{width:'100%',background:'rgb(26,148,255)',display:'flex',justifyContent:'center'}}>
            <WrapperHeader>
                <Col span={5}>
                    <WrapperTextHeader>
                        Inventory & Orders Management
                    </WrapperTextHeader>
                </Col>
                <Col span={13} >
                    <Search
                        placeholder="Tìm kiếm sản phẩm"
                        allowClear
                        enterButton="Tìm kiếm"
                        size="large"
                        // onSearch={onSearch}
                    />
                </Col>
                <Col span={6} style={{display:'flex', gap:'30px',alignItems:'center'}}> 
                    <WrapperHeaderAccount >
                        <UserOutlined style={{fontSize:'30px' }}/>
                        <div>
                            <WrapperTextHeaderSmall >Đăng nhập/Đăng ký</WrapperTextHeaderSmall>
                            <div>
                                <WrapperTextHeaderSmall>Tài khoản</WrapperTextHeaderSmall>
                                <CaretDownOutlined />
                            </div>
                        </div>
                    </WrapperHeaderAccount>
                    <div>
                        <Badge count={5} size="small">
                            <ShoppingCartOutlined style={{fontSize:'30px', color:'white'}}/>
                        </Badge>
                        <WrapperTextHeaderSmall>Giỏ hàng</WrapperTextHeaderSmall>    
                    </div>
                </Col>
            </WrapperHeader>
        </div>
    )
}

export default HeaderComponent; 