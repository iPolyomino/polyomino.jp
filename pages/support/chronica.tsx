import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import Chronica from "@/components/Chronica";
import Footer from "@/components/Footer";

const ChronicaPage = () => {
  return (
    <>
      <title>Chronica support</title>
      <meta name="" content="Rhythmorse support" />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <Chronica />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default ChronicaPage;
