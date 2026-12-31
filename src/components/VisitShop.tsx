import { shop } from "../data/products";

export default function VisitShop() {
  const query = encodeURIComponent(`${shop.name}, ${shop.address}`);

  return (
    <section className="container-page grid items-center gap-8 py-12 md:grid-cols-2">
      <div className="space-y-4">
        <h2 className="text-3xl">Visit the shop</h2>
        <p>{shop.address}</p>
        <p>{shop.hours}</p>
        <p>{shop.phone}</p>
        <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer" className="btn btn-outline">
          Get directions
        </a>
      </div>
      <iframe
        title="Map to the shop"
        src={`https://maps.google.com/maps?q=${query}&output=embed`}
        loading="lazy"
        className="h-64 w-full rounded-2xl bg-sand"
      />
    </section>
  );
}