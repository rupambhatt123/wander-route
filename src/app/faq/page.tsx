import PageBanner from "@/components/PageBanner";
import Faq from "@/components/Faq";
import Quote from "@/components/Quote";

export default function FaqPage() {
  return (
    <>
      <PageBanner pageKey="faq" />
      <Faq />
      <Quote />
    </>
  );
}
