import dynamic from "next/dynamic";
import Head from "next/head";

const GsiMapComparison = dynamic(
  () => import("@/components/GsiMapComparison"),
  {
    ssr: false,
    loading: () => <p role="status">地図を読み込んでいます</p>,
  },
);

export default function GsiPage() {
  return (
    <>
      <Head>
        <title>複数地図同時閲覧ツール</title>
        <meta
          name="description"
          content="国土地理院の標準地図、土地利用図、土地条件図、色別標高図を同じ場所で見比べられます。"
        />
        <link rel="canonical" href="https://polyomino.jp/gsi" />
      </Head>
      <GsiMapComparison />
    </>
  );
}
