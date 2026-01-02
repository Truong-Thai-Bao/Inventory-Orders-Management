import styled from "styled-components";
import { Row } from "antd";


export const WrapperHeader = styled(Row)`
    background-color: rgb(26, 148, 255);
    align-items: center;
    gap:16px;
    flex-wrap: nowrap;
    width:1270px;
    padding:10px 0;
`

export const WrapperTextHeader = styled.span `
    font-size: 18px;
    color: white;
    font-weight: bold;
    text-align: left;
`

export const WrapperHeaderAccount = styled.div `
    display: flex;
    align-items: center;
    color: white;
    gap: 15px;
`

export const WrapperTextHeaderSmall = styled.span `
    font-size: 12px;
    color: #fff;
    white-space: nowrap;
`
