import React from 'react';
import NavBar from '../Atoms/NavbarComp';
import { Box, Typography, Button, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import '../../Styles/home.scss';
import logos from '../../assets/logos.png'
import leftbg from '../../assets/bg.png';
import rightbg from '../../assets/bg.png';
import topCenterImage from '../../assets/top.png';
import centerImage from '../../assets/bottom.png';
import leftImage from '../../assets/left.png';
import rightImage from '../../assets/right.png';
import PromoSection from '../Molecules/PromoComp';
import ProductList from '../../Constants/CardData';
import separator from '../../assets/separator.png'
import peaky from '../../assets/peaky.png'
import ButtonComp from '../Atoms/ButtonComp';
import features from '../../assets/features.png'
import mulimg from '../../assets/mulimg.png'
import ImageCarousel from '../Molecules/imagecarousel';
import card from '../../assets/card.png'
import card1 from '../../assets/card1.png'
import card2 from '../../assets/card2.png'
import subscribe from '../../assets/subscribe.png'
import Footer from '../Atoms/footer';


const Homepage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    const imageUrls = [
  card,
  card1,
  card2,
];

  return (
    <Box>
      <NavBar />

      <Box className="hero-container" flexDirection={isMobile ? 'column' : 'row'}>
        {/* Left */}
         {!isMobile && !isTablet && (<Box className="hero-item">
          <img src={leftbg} style={{position:"relative"}} alt="Left Model" />
          <img src={leftImage} style={{position:"absolute",top:"300px",left:"155px"}} />
        </Box>)}

        {/* Center */}
        <Box className="hero-center" justifyContent={"center"}>
          <img src={topCenterImage} alt="Top Center" className="hero-top-img" />

          <Typography variant="h5" className="hero-title">ULTIMATE</Typography>
          <Typography variant="h2" className="hero-sale">SALE</Typography>
          <Typography variant="body1" className="hero-subtitle">NEW COLLECTION</Typography>

          <Button className="hero-button" variant="contained">SHOP NOW</Button>

          <img src={centerImage} alt="Bottom Center" className="hero-bottom-img" />
        </Box>

        {/* Right */}
        {!isMobile && !isTablet && (<Box className="hero-item">
          <img src={rightbg} style={{position:"relative"}} />
          <img src={rightImage} style={{position:"absolute",top:"260px",right:"215px",width:"220px"}}  />
        </Box>)}
      </Box>

       {!isMobile && !isTablet && (<Box><img src={logos} style={{paddingLeft:"170px",width:"1100px",paddingBottom:"20px"}}  /></Box>)}
      <Box> <PromoSection/></Box>

      <Box>
        <Typography className='new-arr'>New Arrivals</Typography>
        <Typography className='new-arr2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis <br /> ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin </Typography>
      </Box>

      {!isMobile && !isTablet && (<Box display={'flex'} justifyContent={"center"} pt={4} gap={8} >
        <Typography className='fashion'>Men's Fashion</Typography>
        <Typography className='fashion1'>Women's Fashion</Typography>
        <Typography className='fashion'>Women Accessories</Typography>
        <Typography className='fashion'>Men Accessories</Typography>
        <Typography className='fashion'>Discount Deals</Typography>

      </Box>)}


     
<Box>
  <ProductList/>
   {!isMobile && !isTablet && (<ButtonComp className="view-more" btnText="View more" type="submit" />)}
</Box>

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

{!isMobile && !isTablet && (<Box className="boxCont1" >
  <Typography className='text1'>Follow Us On Instagram</Typography>
   <Typography className='text2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis <br /> ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin </Typography>
   <img src={mulimg} className='img10' />
</Box>)}

<Box>
  <Typography className='cust1'>This Is What Our Customers Say</Typography>
  <Typography className='desc'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis</Typography>
 <ImageCarousel images={imageUrls} />
</Box>

{!isMobile && !isTablet && (<Box>
  <img src={subscribe} width={1000} style={{marginLeft:"220px",paddingBottom:"20px"}} />
</Box>)}
<hr />
<Footer/>










    </Box>
    
    
  );
}

export default Homepage;
