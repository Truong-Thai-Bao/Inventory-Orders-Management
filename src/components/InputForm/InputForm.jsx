import React from "react";
import { InputFormStyle } from "./style";

const InputForm = (props) => {
    const {placeholder = 'Nhập text',...rests} = props;
    const [valueInput,setValueInput] = React.useState('');
    return(
        <InputFormStyle
            placeholder={placeholder}
            value={valueInput}
            {...rests}
        />
    )
}

export default InputForm;