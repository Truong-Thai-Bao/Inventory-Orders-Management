import styled from "styled-components";
import { Input } from "antd";

export const InputFormStyle = styled(Input)`
    borser-top: none;
    border-left: none;
    border-right: none;
    outline: none;
    &:focus {
        background-color: rgb(232,240,254);
    }
`