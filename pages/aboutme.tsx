import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import RawArticle from "@/components/RawArticle";
import Footer from "@/components/Footer";

type Props = { aboutmeHTML: string; historyHTML: string; lifeHTML: string };

const AboutMe = ({ aboutmeHTML, historyHTML, lifeHTML }: Props) => {
  return (
    <>
      <title>About</title>
      <meta name="description" content="Hagi's portfolio website." />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <RawArticle html={aboutmeHTML} />
          </Grid>
          <Grid size={12}>
            <RawArticle html={historyHTML} />
          </Grid>
          <Grid size={12}>
            <RawArticle html={lifeHTML} />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default AboutMe;
