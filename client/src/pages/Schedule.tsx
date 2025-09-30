import { LocationFilter } from "@/components/LocationFilter";
import { ScheduleTable } from "@/components/ScheduleTable";
import { useState } from "react";

export default function Schedule() {
  const [region, setRegion] = useState("");
  const [localAuthority, setLocalAuthority] = useState("");

  const handleLocationChange = (newRegion: string, newAuthority: string) => {
    setRegion(newRegion);
    setLocalAuthority(newAuthority);
  };

  return (
    <div className="space-y-6" data-testid="page-schedule">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Available Collections</h2>
        <p className="text-muted-foreground">View your upcoming surplus food collection slots from retailers</p>
      </div>

      <LocationFilter onLocationChange={handleLocationChange} />

      <ScheduleTable region={region} localAuthority={localAuthority} />
    </div>
  );
}
