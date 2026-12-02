import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import Morse from "@/components/Morse";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <title>Morse code table</title>
      <meta name="description" content="Morse code table" />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <Morse />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default Index;
