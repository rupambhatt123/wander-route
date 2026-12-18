import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export default function ContactPage() {
  return (
    <>
      <PageBanner pageKey="contact" />
      <Contact />
      <Faq />
    </>
  );
}
