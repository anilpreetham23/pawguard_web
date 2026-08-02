import type { RescueCenter } from "@/types";

/**
 * Static "Nearby Rescue Centers" content.
 *
 * The backend exposes NO rescue-center/shelter directory endpoint (the rescue
 * API is request-based; the only partner directory is the veterinary network
 * under `/portal/veterinary-network`), so these partner cards remain static
 * editorial content. All other rescue data (cases, success stories) is served
 * by the live API. See IMPLEMENTATION_REPORT_RESCUE.md and CLEANUP_REPORT.md.
 */
export const rescueCenters: RescueCenter[] = [
  {
    id: "paws-claws",
    name: "Paws & Claws Rescue",
    phone: "+91 98765 01000",
    email: "hello@pawsandclaws.org",
    address: "Plot 24, Road No. 12, Banjara Hills, Hyderabad, Telangana",
    hours: "Open 24 hours",
    distance: "0.8 km",
    services: ["Emergency Response", "Sheltering", "Medical Care"],
    verified: true,
  },
  {
    id: "happy-tails",
    name: "Happy Tails Shelter",
    phone: "+91 98765 02000",
    email: "adopt@happytails.org",
    address: "H.No 8-2-293, Jubilee Hills, Hyderabad, Telangana",
    hours: "Open 24 hours",
    distance: "1.2 km",
    services: ["Emergency Response", "Sheltering"],
    verified: true,
  },
  {
    id: "second-chance",
    name: "Second Chance Sanctuary",
    phone: "+91 98765 03000",
    email: "contact@secondchance.org",
    address: "Survey No. 45, Shamirpet, Medchal, Telangana",
    hours: "6:00 AM - 10:00 PM",
    distance: "2.4 km",
    services: ["Sheltering", "Rehabilitation", "Fostering"],
    verified: true,
  },
  {
    id: "furry-friends",
    name: "Furry Friends Network",
    phone: "+91 98765 04000",
    email: "info@furryfriends.org",
    address: "Gachibowli Main Road, Gachibowli, Hyderabad, Telangana",
    hours: "Open 24 hours",
    distance: "3.1 km",
    services: ["Emergency Response", "Transport"],
    verified: true,
  },
  {
    id: "animal-hope",
    name: "Animal Hope Foundation",
    phone: "+91 98765 06000",
    email: "hope@animalhopefoundation.org",
    address: "Kondapur, Serilingampally, Hyderabad, Telangana",
    hours: "7:00 AM - 9:00 PM",
    distance: "4.6 km",
    services: ["Sheltering", "Veterinary Care"],
    verified: true,
  },
  {
    id: "safe-paws",
    name: "Safe Paws Initiative",
    phone: "+91 98765 07000",
    email: "support@safepaws.org",
    address: "Uppal Main Road, Uppal, Hyderabad, Telangana",
    hours: "Open 24 hours",
    distance: "5.2 km",
    services: ["Emergency Response", "Sheltering", "Rehabilitation"],
    verified: true,
  },
];
