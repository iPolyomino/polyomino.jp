import type { NextPage } from "next";
import Head from "next/head";
import Grid from "@mui/material/Grid";

import NavigationBar from "@/components/NavigationBar";
import CenterrizedHorizontalGrid from "@/components/CenterrizedHorizontalGrid";
import ChronicaUsage from "@/components/ChronicaUsage";
import Footer from "@/components/Footer";

const ChronicaPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>家族年表 Chronicaの使い方・サポート</title>
        <meta
          name="description"
          content="家族年表 Chronicaで人物や予定を登録し、誕生日を写真付きの記録にする方法を紹介します。通知の設定、iCloud同期、よくある質問、お問い合わせ先も掲載しています。"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavigationBar />
      <CenterrizedHorizontalGrid>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={12}>
          <Grid size={12}>
            <ChronicaUsage />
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
