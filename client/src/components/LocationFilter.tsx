import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { useState } from "react";

interface LocationFilterProps {
  onLocationChange: (region: string, localAuthority: string) => void;
}

// TODO: Remove mock data - replace with actual location data from API
const regions = {
  "Scotland": ["Aberdeen City", "Aberdeenshire", "Angus", "Argyll and Bute", "City of Edinburgh", "Clackmannanshire", "Dumfries and Galloway", "Dundee City", "East Ayrshire", "East Dunbartonshire", "East Lothian", "East Renfrewshire", "Falkirk", "Fife", "Glasgow City", "Highland", "Inverclyde", "Midlothian", "Moray", "North Ayrshire", "North Lanarkshire", "Orkney Islands", "Perth and Kinross", "Renfrewshire", "Scottish Borders", "Shetland Islands", "South Ayrshire", "South Lanarkshire", "Stirling", "West Dunbartonshire", "West Lothian", "Western Isles"],
  "Lancashire and Cumbria": ["Blackburn with Darwen", "Blackpool", "Lancashire", "Cumbria", "Allerdale", "Barrow-in-Furness", "Carlisle", "Copeland", "Eden", "South Lakeland"],
  "North East": ["County Durham", "Darlington", "Gateshead", "Hartlepool", "Middlesbrough", "Newcastle upon Tyne", "North Tyneside", "Northumberland", "Redcar and Cleveland", "South Tyneside", "Stockton-on-Tees", "Sunderland"],
  "North Yorkshire": ["North Yorkshire", "York", "Craven", "Hambleton", "Harrogate", "Richmondshire", "Ryedale", "Scarborough", "Selby"],
  "Northern Ireland": ["Antrim and Newtownabbey", "Ards and North Down", "Armagh City, Banbridge and Craigavon", "Belfast", "Causeway Coast and Glens", "Derry City and Strabane", "Fermanagh and Omagh", "Lisburn and Castlereagh", "Mid and East Antrim", "Mid Ulster", "Newry, Mourne and Down"],
};

export function LocationFilter({ onLocationChange }: LocationFilterProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedAuthority, setSelectedAuthority] = useState<string>("");

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedAuthority("");
    onLocationChange(region, "");
  };

  const handleAuthorityChange = (authority: string) => {
    setSelectedAuthority(authority);
    onLocationChange(selectedRegion, authority);
  };

  return (
    <Card data-testid="card-location-filter">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Find Collections in Your Area
        </CardTitle>
        <CardDescription>Select your region and local authority to see available collections</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Region</label>
          <Select onValueChange={handleRegionChange} value={selectedRegion}>
            <SelectTrigger data-testid="select-region">
              <SelectValue placeholder="Select your region" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(regions).map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedRegion && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Local Authority</label>
            <Select onValueChange={handleAuthorityChange} value={selectedAuthority}>
              <SelectTrigger data-testid="select-local-authority">
                <SelectValue placeholder="Select your local authority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All authorities in {selectedRegion}</SelectItem>
                {regions[selectedRegion as keyof typeof regions].map((authority) => (
                  <SelectItem key={authority} value={authority}>
                    {authority}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {selectedRegion && selectedAuthority && selectedAuthority !== "all" && (
          <div className="p-3 bg-muted rounded-md" data-testid="text-location-selected">
            <p className="text-sm">
              <span className="font-medium">Showing collections for:</span>
              <br />
              {selectedAuthority}, {selectedRegion}
            </p>
          </div>
        )}

        {selectedRegion && selectedAuthority === "all" && (
          <div className="p-3 bg-muted rounded-md" data-testid="text-location-selected">
            <p className="text-sm">
              <span className="font-medium">Showing all collections in:</span>
              <br />
              {selectedRegion}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
