import PageBanner from "@/components/PageBanner";
import Destinations from "@/components/Destinations";
import WhyChooseUs from "@/components/WhyChooseUs";
import Quote from "@/components/Quote";

export default function DestinationsPage() {
  return (
    <>
      <PageBanner pageKey="destinations" />
      <Destinations />
      <WhyChooseUs />
      <Quote />
    </>
  );
}
