import styled from "styled-components";
import ButtonComponent from "../../components/ButtonComponent/ButtonComponent";

export const WrapperTypeProduct = styled.div `
    display: flex;
    align-items: center;
    gap: 24px;
    justify-content: flex-start;
    height: 44px;
`

export const WrapperButtonMore = styled(ButtonComponent)`
    border: 1px solid rgb(11, 116, 229);
    color: rgb(11, 116, 229);
    width: 240px;
    height: 38px;
    border-radius: 4px;
    background-color: #fff;


    &:hover {
        color: #fff !important;
        background-color: rgb(13, 92, 182) !important;
        span {
            color: #fff;
        }
    }
`


export const WrapperProducts = styled.div `
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: 20px;
`