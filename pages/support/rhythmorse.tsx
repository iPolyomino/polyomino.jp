import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import Rhythmorse from "@/components/Rhythmorse";
import Footer from "@/components/Footer";

type Props = { html: string };

const RhythmorsePage = ({ html }: Props) => {
  return (
    <>
      <title>Rhythmorse support</title>
      <meta name="" content="Rhythmorse support" />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <Rhythmorse html={html} />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default RhythmorsePage;
