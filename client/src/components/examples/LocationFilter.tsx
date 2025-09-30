import { LocationFilter } from "../LocationFilter";
import { useState } from "react";

export default function LocationFilterExample() {
  const [region, setRegion] = useState("");
  const [localAuthority, setLocalAuthority] = useState("");

  const handleLocationChange = (newRegion: string, newAuthority: string) => {
    setRegion(newRegion);
    setLocalAuthority(newAuthority);
    console.log("Location changed:", newRegion, newAuthority);
  };

  return (
    <div className="p-8 max-w-2xl">
      <LocationFilter onLocationChange={handleLocationChange} />
    </div>
  );
}
