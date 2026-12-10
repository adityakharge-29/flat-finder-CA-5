"use client";
import { useState } from "react";
import FlatCard from "@/components/FlatCard";
import { Listing } from "@/lib/listings";

type Props = {
  listings: Listing[];
};

export default function SearchList({ listings }: Props) {
  const [query, setQuery] = useState("");

  // TODO (Task 2b): keep only the listings whose area matches the search text.
  const visible = listings.filter((l) => l.area.includes(query));

  return (
    <div>
      <input
        className="search"
        placeholder="Search by area"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {/* TODO (Task 2a): connect the input to the query state. */}
      
      {/* TODO (Task 2c): show No flats found when nothing matches. */}
      {visible.length === 0 && <p>No flats found</p>}
      <p className="count">{visible.length} flats found</p>
      <div className="grid">
        {visible.map((l) => (
          <FlatCard key={l.id} listing={l} />
        ))}
      </div>
    </div>
  );
}
