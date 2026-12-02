import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import TRPG from "@/components/TRPG";
import Footer from "@/components/Footer";
import ContentsCard from "@/components/ContentsCard";
import { trpgDiceLanguages } from "@/lib/trpgDiceLanguages";

type Props = { html: string };

const TrpgDice = ({ html }: Props) => {
  return (
    <>
      <title>TRPG DICE support</title>
      <meta name="" content="TRPG DICE support" />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <ContentsCard>
              <nav aria-label="Privacy policy languages">
                <ul>
                  {trpgDiceLanguages.map(({ code, name }) => (
                    <li key={code}>
                      <a
                        href={
                          code === "en"
                            ? "/support/trpg-dice"
                            : `/support/trpg-dice/${code}`
                        }
                        hrefLang={code}
                        lang={code}
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </ContentsCard>
          </Grid>
          <Grid size={12}>
            <TRPG html={html} />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default TrpgDice;
