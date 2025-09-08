import { Button } from '@mui/material';
import React from 'react';

function ButtonComp({ btnText = "Button", ...props }) {
  return (
    <Button variant="outlined" {...props}>
      {btnText}
    </Button>
  );
}

export default ButtonComp;
