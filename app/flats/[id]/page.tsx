import MapBox from "@/components/MapBox";
import { getListing } from "@/lib/listings";
import { Metadata } from "next";  



// TODO (Task 4c): pre-build one page for every listing.
export async function generateStaticParams() {
  return getListing().map((l) => ({ id: l.id }));
}

export default function FlatPage({ params }: { params: { id: string } }) {
  const listing = getListing(params.id);
  if (!listing) {
    return <h1>Flat not found</h1>;
  }
  return (
    <div>
      <h1>{listing.title}</h1>
      <p className="meta">{listing.area} · {listing.type} · Rs {listing.rent} a month</p>
      <p>{listing.description}</p>
      <MapBox area={listing.area} />
    </div>
  );
}
