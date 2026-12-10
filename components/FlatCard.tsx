import Link from "next/link";
import ListedAgo from "@/components/ListedAgo";
import { Listing } from "@/lib/listings";
import Image from "next/image";
type Props = {
  listing: Listing;
};

export default function FlatCard({ listing }: Props) {
  return (
    <div className="card">
      <div className="photo">
        {/* TODO (Task 4a): replace this <img> with the Image component from next/image. */}
        <Image src={listing.photo} alt={listing.title} width={300} height={200} />
      </div>
      <div className="card-body">
        <h3>{listing.title}</h3>
        <p className="meta">{listing.area} · {listing.type} · Rs {listing.rent}</p>
        <ListedAgo start={listing.listedMinutesAgo} />
        <p><Link href={"/flats/" + listing.id}>View flat</Link></p>
      </div>
    </div>
  );
}
