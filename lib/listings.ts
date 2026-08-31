export type Listing = {
  slug: string;
  name: string;
  location: string;
  acres: number;
  price: number;
  type: "Homesite" | "Recreational" | "Agricultural" | "Investment";
  tag: string;
  gradient: string;
  description: string;
};

export const listings: Listing[] = [
  {
    slug: "ridgeline-meadow",
    name: "Ridgeline Meadow",
    location: "Blue Hollow County",
    acres: 12.4,
    price: 189000,
    type: "Homesite",
    tag: "South-facing slope",
    gradient: "from-[#3d5a3d] to-[#1b3a2b]",
    description:
      "Elevated meadow with long sightlines, a seasonal creek, and power at the road. Ready for a build within the year.",
  },
  {
    slug: "sable-creek-bottoms",
    name: "Sable Creek Bottoms",
    location: "Marrow Township",
    acres: 41.0,
    price: 264500,
    type: "Agricultural",
    tag: "Tillable + timber mix",
    gradient: "from-[#7c8a5c] to-[#3d4a2b]",
    description:
      "Productive river-bottom soil bordered by mature hardwood. Currently leased for row crop, transferable at closing.",
  },
  {
    slug: "old-stagecoach-tract",
    name: "Old Stagecoach Tract",
    location: "Windmere",
    acres: 6.2,
    price: 96000,
    type: "Recreational",
    tag: "Wooded, borders public land",
    gradient: "from-[#5a4a3d] to-[#2b241b]",
    description:
      "Rolling hardwoods with an established trail network, shared boundary with state forest, and a cleared camp pad.",
  },
  {
    slug: "harbor-view-parcel",
    name: "Harbor View Parcel",
    location: "Coldwater Bay",
    acres: 2.8,
    price: 312000,
    type: "Investment",
    tag: "Zoned mixed-use",
    gradient: "from-[#c1622d] to-[#5a2f16]",
    description:
      "Corner lot near the new marina expansion, already zoned mixed-use. Utilities stubbed to the property line.",
  },
  {
    slug: "quiet-hollow",
    name: "Quiet Hollow",
    location: "Blue Hollow County",
    acres: 19.7,
    price: 154000,
    type: "Homesite",
    tag: "Private, spring-fed pond",
    gradient: "from-[#3d5a3d] to-[#122a1f]",
    description:
      "Tucked at the end of a gravel lane, a two-acre spring-fed pond anchors this quiet, buildable parcel.",
  },
  {
    slug: "north-forty",
    name: "The North Forty",
    location: "Marrow Township",
    acres: 40.0,
    price: 228000,
    type: "Agricultural",
    tag: "Open pasture",
    gradient: "from-[#7c8a5c] to-[#2b3a1b]",
    description:
      "Fenced pasture with a stock pond and outbuilding, previously grazed. Good hay ground with road frontage on two sides.",
  },
];

export const stats = [
  { label: "Acres closed", value: 18400, suffix: "+" },
  { label: "Parcels sold", value: 640, suffix: "+" },
  { label: "Counties covered", value: 12, suffix: "" },
  { label: "Avg. days to close", value: 34, suffix: "" },
];