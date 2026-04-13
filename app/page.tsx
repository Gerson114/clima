import Banner from "@/components/banner/banner";
import CardDia from "@/components/cardDia/card";
import Header from "@/components/header/header";
import MapClient from "@/components/map/MapClient";

interface HomeProps {
  searchParams: Promise<{ lat?: string; lon?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { lat, lon } = await searchParams;

  const latitude = lat ? parseFloat(lat) : undefined;
  const longitude = lon ? parseFloat(lon) : undefined;

  return (
    <>
      <Header />
      <main>
        <Banner 
          lat={latitude} 
          lon={longitude} 
        />
        <CardDia 
          lat={latitude} 
          lon={longitude} 
        />
        <MapClient 
          lat={latitude ?? 51.5074} 
          lon={longitude ?? -0.1278} 
        />
      </main>
    </>
  );
}
