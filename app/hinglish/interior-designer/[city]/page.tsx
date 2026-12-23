import CityView from "@/components/views/CityView";
import { cities } from "@/lib/cities";
import { cityMetadata } from "@/lib/pageMetadata";

export const revalidate = 60;

// Only the cities in lib/cities.ts exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => cities.map(({ slug }) => ({ city: slug }));

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props) {
  return cityMetadata((await params).city, "hi");
}

export default async function HinglishCityPage({ params }: Props) {
  return <CityView slug={(await params).city} lang="hi" />;
}
