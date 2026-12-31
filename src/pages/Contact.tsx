import VisitShop from "../components/VisitShop";
import { whatsappLink } from "../lib/whatsapp";

export default function Contact() {
  return (
    <>
      <section className="container-page pt-12">
        <h1 className="text-4xl">Visit or contact us</h1>
        <p className="mt-3 text-muted">The fastest way to reach us is WhatsApp.</p>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary mt-6">Chat on WhatsApp</a>
      </section>
      <VisitShop />
    </>
  );
}