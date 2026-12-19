import PageBanner from "@/components/PageBanner";
import Destinations from "@/components/Destinations";
import Quote from "@/components/Quote";

export default function DestinationsPage() {
  return (
    <>
      <PageBanner pageKey="destinations" />
      <Destinations showAll={true} />
      <Quote />
    </>
  );
}
