import { TextField } from '@mui/material'
import React from 'react'

function InputBoxComponent({ placeholder = "asdf", label, ...props }) {
    return (
        <div>
            <TextField id="outlined-basic" variant="outlined" placeholder={placeholder} {...props} />
        </div>
    )
}

export default InputBoxComponent