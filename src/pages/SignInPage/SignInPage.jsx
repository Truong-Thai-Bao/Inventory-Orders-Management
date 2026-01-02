import React from "react";  
import { WrapperContainerLeft, WrapperTextRight } from "../../pages/SignInPage/style";
import InputForm from "../../components/InputForm/InputForm";
import ButtonComponent from "../../components/ButtonComponent/ButtonComponent";
import { WrapperContainerRight } from "../../pages/SignInPage/style";
import loginLogo from "../../assets/images/login_logo.jpg";
import {Image} from "antd";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";

const SignInPage = () => {
    const [isShowPass,setIsShowPass] = React.useState(false)
    return (
        <div style={{display:'flex',alignItems:'center',justifyContent:'center' ,height:'100vh',backgroundColor:'rgba(0,0,0,0.53)'}}>
            <div style={{width:'800px',height:'445px',borderRadius:'6px',background:'#fff',display:'flex'}}>
                <WrapperContainerLeft>
                    <h1>Xin chào</h1>
                    <p style={{fontSize:'13px'}}>Đăng nhập vào tài khoản</p>
                    <InputForm style={{marginBottom:'10px'}}placeholder="abc@gmail.com"/>
                    <div style={{position:'relative'}}>
                        <span style={{
                            zIndex:10,
                            position:'absolute',
                            top:'10px',
                            right:'8px',
                            fontSize:'15px',
                            cursor:'pointer'
                        }}>{
                            isShowPass?(
                                <EyeFilled />
                            ):(
                                <EyeInvisibleFilled />
                            )
                        }
                        </span>
                        <InputForm placeholder='Mật khẩu' type={isShowPass?'text':'password'}/>
                    </div>
                    <ButtonComponent
                            bordered={false}
                            size={20}
                            styleButton={{
                                backgroundColor:'rgb(255,57,69)',
                                height:'40px',
                                width:'100%',
                                margin:'26px 0 10px'
                            }}
                            textButton={"Đăng nhập"}
                            styleTextButton={{color:'white'}}
                        ></ButtonComponent>
                        <p><WrapperTextRight>Quên mật khẩu</WrapperTextRight></p>
                        <p style={{fontSize:'13px'}}>Bạn chưa có tài khoản? <WrapperTextRight>Đăng ký</WrapperTextRight></p>
                </WrapperContainerLeft>
                <WrapperContainerRight>
                    <Image src={loginLogo} alt="loginLogo" preview={false} height="203px" width="203px"/>
                </WrapperContainerRight>
            </div>
        </div>
    )
}

export default SignInPage; 