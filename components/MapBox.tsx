"use client";
import AreaMap from "@/components/AreaMap";
import dynamic from "next/dynamic";

// TODO (Task 4b): AreaMap only works in the browser. Load it so it is never rendered on the server.
const AreaMapClient = dynamic(() => import("@/components/AreaMap"), { ssr: false });


export default function MapBox({ area }: { area: string }) {
  return <AreaMapClient area={area} />;
}
