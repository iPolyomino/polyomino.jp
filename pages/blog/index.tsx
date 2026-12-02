import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import Article from "@/components/Article";
import Footer from "@/components/Footer";

import type { ArticleData } from "@/types/ArticleData";

type Props = { summary: ArticleData[] };

const Blog = ({ summary }: Props) => {
  return (
    <>
      <title>Blog</title>
      <meta name="description" content="Hagi blog index page" />
      <meta name="keywords" content="Hagi,iPolyomino,polyomino,blog" />
      <meta name="author" content="Hagi" />
      <link rel="icon" href="/favicon.ico" />
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          {summary.map((article, i) => (
            <Grid size={12} key={i}>
              <Article data={article} />
            </Grid>
          ))}
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </CenterrizedHorizontalGrid>
    </>
  );
};

export default Blog;
