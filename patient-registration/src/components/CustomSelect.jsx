import {
FormControl,
InputLabel,
Select,
MenuItem,
FormHelperText
}
from "@mui/material";

import {
useField
}
from "formik";

function CustomSelect({

label,
options,
...props

}){

const[
field,
meta
]=useField(props);

return(

<FormControl
fullWidth
error={
meta.touched &&
Boolean(meta.error)
}
>

<InputLabel>

{label}

</InputLabel>

<Select
{...field}
label={label}
>

{
options.map(
(item)=>(

<MenuItem
key={item}
value={item}
>

{item}

</MenuItem>

)
)
}

</Select>

<FormHelperText>

{
meta.touched &&
meta.error
}

</FormHelperText>

</FormControl>

);

}

export default CustomSelect;