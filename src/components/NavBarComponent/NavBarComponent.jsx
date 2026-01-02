import React from "react";
import { WrapperLableText, WrapperTextValue, WrapperContent, WrapperTextPrice } from "./style";
import { Checkbox } from "antd";
import { Rate } from "antd";



const NavBarComponent = () => {
    const onChange = () => {}

    const renderContent = (type,options) => {
        switch(type) {
            case "text":
                return options.map((option) => {
                    return (
                        <WrapperTextValue>{option}</WrapperTextValue>
                    )
                })
            case 'checkbox':
                return (
                    <Checkbox.Group style={{ width: '100%', display:'flex', flexDirection:'column', gap:'12px'}} onChange={onChange}>
                        {options.map((option) => {
                            return (
                                <Checkbox value={option.value}>{option.label}</Checkbox>
                            )
                        })}
                    </Checkbox.Group>
                )
            case 'star':
                return (
                    options.map((option) => {
                        return (
                            <div style={{display:'flex' ,gap:'4px'}}>
                                <Rate style={{ fontSize: '12px' }} disabled defaultValue={option} />
                                <span>{`từ ${option} sao`}</span>
                            </div>
                        )
                    })
                )
            case 'price':
                return options.map((option) => {
                    return (
                        <WrapperTextPrice>{option}</WrapperTextPrice>
                    )
                })
            default:
                return "Lable";
        }

    }


    return (
        <div>
            <WrapperLableText>Lable</WrapperLableText>
            <WrapperContent>
                {renderContent("text",['TV', 'Laptop', 'Tablet', 'Smart Phone', 'Smart Watch'])}
                {renderContent("checkbox",[
                    {value: 'A', label: 'A'},
                    {value: 'B', label: 'B'},
                ])}
                {renderContent("star",[
                    5,4,3
                ])}
                {renderContent("price",[
                    "Dưới 1 triệu",
                    "1 triệu - 3 triệu",
                    "3 triệu - 7 triệu",
                    "7 triệu - 13 triệu",
                    "Trên 13 triệu",
                ])}
            </WrapperContent>
        </div>
    )
}

export default NavBarComponent; 