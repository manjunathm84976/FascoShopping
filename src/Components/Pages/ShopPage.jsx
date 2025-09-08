import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react'
import NavbarComp from '../Atoms/NavbarComp'
import FashionPage from '../FashionPage/Fashion'
import separator from '../../assets/separator.png'
import peaky from '../../assets/peaky.png'
import ButtonComp from '../Atoms/ButtonComp';
import features from '../../assets/features.png'
import mulimg from '../../assets/mulimg.png'
import subscribe from '../../assets/subscribe.png'
import Footer from '../Atoms/footer';


function ShopPage() {
     const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down('md'));
        const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  return (
   <Box>
    <NavbarComp/>
    <FashionPage/>

 {!isMobile && !isTablet && (<Box sx={{height:"500px",background:"#DADADA",position:"relative"}}>
  <Box><img src={separator} style={{height:"500px",position:"absolute",left:"762px"}} /></Box>
  <Box><img src={peaky} style={{position:"absolute",height:"500px",left:"00px"}} /></Box>
          <Box padding={4}>
            <Typography className='name1'>Women Collection</Typography>
            <Typography className='name2'>Peaky Blinders</Typography>
              <Typography className='name3'>DESCRIPTION</Typography>
                <Typography className='name4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque <br /> duis ultrices sollicitudin. Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit. Scelerisque duis.</Typography>
                <Box display={'flex'}>
                  <Typography className='size'>Size:</Typography>
                  <Typography className='msize'>M</Typography>
                </Box>
                <Typography className='money'>$100.00</Typography>
                <ButtonComp className="buybtn" btnText="Buy Now" type="submit" />
            </Box>
</Box>)}

{!isMobile && !isTablet && (<Box>
<img src={features} style={{width:"1440px"}} />
</Box>)}
<Box className="boxCont1" >
  <Typography className='text1'>Follow Us On Instagram</Typography>
   <Typography className='text2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis <br /> ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin </Typography>
   {!isMobile && !isTablet && (<img src={mulimg} className='img10' />)}
</Box>

{!isMobile && !isTablet && (<Box>
  <img src={subscribe} width={1000} style={{marginLeft:"220px",paddingBottom:"20px"}} />
</Box>)}
<hr />
<Footer/>

   </Box>


  )
}

export default ShopPage
