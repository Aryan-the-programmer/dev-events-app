export type EventItem = {
    image  : string;
    title  : string; 
    slug   : string;
    location : string;
    date   : string;
    time   : string;
}

export const events : EventItem[] = [
  {
    title: "Tech Conference 2024",
    image: "/images/event1.png",
    slug: "tech-conference-2024",
    location: "San Francisco, CA",
    date: "2024-09-15",
    time: "09:00 AM",
  },
  {
    title: "Global Hackathon",
    image: "/images/event2.png",
    slug: "global-hackathon",
    location: "New York, NY",
    date: "2024-10-20",
    time: "10:00 AM",
  },
  {
    title: "Developer Meetup",
    image: "/images/event3.png",
    slug: "developer-meetup",
    location: "Austin, TX",
    date: "2024-11-05",
    time: "06:00 PM",
  },
  {
    title: "AI Symposium",
    image: "/images/event4.png",
    slug: "ai-symposium",
    location: "Seattle, WA",
    date: "2024-12-10",
    time: "02:00 PM",
  },
  {
    title: "Cloud Expo",
    image: "/images/event5.png",
    slug: "cloud-expo",
    location: "Chicago, IL",
    date: "2025-01-15",
    time: "11:00 AM",
  },{
    title: "Mobile Dev Summit",
    image: "/images/event6.png",
    slug: "mobile-dev-summit",
    location: "Los Angeles, CA",
    date: "2025-02-20",
    time: "09:30 AM",
  }
]
