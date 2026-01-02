import styled from "styled-components";
import { Col, Image } from "antd";
import { InputNumber } from "antd"; 



export const WrapperStyleImage = styled(Image)`
    height: 64px;
    width: 64px;

`
export const WrapperStyleCol = styled(Col)`
    flex-basis: unset;
    display: flex;
`
export const WrapperNameProduct = styled.h1`
    margin: 0 0 4px;
    color: rgb(36,36,36);
    font-size: 24px;
    font-weight: 300;
    line-height: 32px;
    word-break: break-word;
`

export const WrapperStyledTextSell = styled.span`
    font-size: 15px;
    line-height: 24px;
    color: rgb(120,120,120);
`

export const WrapperPriceProduct = styled.div`
    backgroundColor: rgb(250,250,250);
    borderRadius: 4px;
`

export const WrapperPriceTextProduct = styled.h1`
    font-size: 24px;
    font-weight: 600;
    line-height: 150%;
    padding:10px;
    marginTop:10px;
`

export const WrapperQuanlityProduct = styled.div`
    display: flex;
    gap:4px;
    align-items: center;
    border-radius: 4px;
    border: 1px solid #ccc;
    width: 100px;

`

export const WrapperInputNumber = styled(InputNumber)`
    &.ant-input-number.ant-input-number-sm {
        width: 40px;
        border-top: none;
        border-bottom: none;
    }
`

