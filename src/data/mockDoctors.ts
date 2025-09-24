import type { DoctorCardProps } from "../components/DoctorCard";
import firstDoctor from "@/assets/firstdoctor.svg";
import SecondDoctor from "@/assets/seccondDoctor.svg";
import ThirdDoctor from "@/assets/ThirdDoctor.svg";
import reviewOne from "@/assets/reviewImgone.svg";
import reviewTwo from "@/assets/reviewImgtwo.svg";
import reviewThree from "@/assets/reviewImgthree.svg";

export const mockDoctors: DoctorCardProps[] = [
  {
    id: "1",
    isFavorited: false,
    hasBookedBefore: false,
    profileImages: [
      firstDoctor,
      SecondDoctor,
      ThirdDoctor,
      firstDoctor,
      firstDoctor,
    ],
    name: "Katherine Carroll, DO",
    title: "Primary Care Doctor",
    location: "52087 Toney Neck Suite 296",
    rating: 5.0,
    reviewCount: 99,
    insuranceProviders: ["Dyson", "Aetna", "Blue Cross"],
    showBookAgainButton: true,
    showBookAppointmentButton: false,
    calendar: undefined,
    otherNotification: true,
    reviewImgs: [reviewOne, reviewTwo, reviewThree]
  },
  {
    id: "2",
    isFavorited: true,
    hasBookedBefore: true,
    profileImages: [
      SecondDoctor,
      firstDoctor,
      firstDoctor,
      firstDoctor,
      firstDoctor,
    ],
    name: "Steven Weiner, MD",
    title: "Primary Care Doctor",
    location: "52067 Eanes Hook Suite 2PM",
    rating: 5.0,
    reviewCount: 99,
    insuranceProviders: ["Dyson", "Aetna", "Blue Cross"],
    showBookAgainButton: false,
    showBookAppointmentButton: false,
    calendar: [
      {
        day: "MON",
        date: "8",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "TUE",
        date: "9",
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "WED",
        date: "10",
        timeSlots: undefined,
        isSelectedDay: false,
      },
      {
        day: "THU",
        date: "11",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "FRI",
        date: "12",
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SUN",
        date: "13",
       
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SAT",
        date: "14",

        hasMoreSlots: false,
        isSelectedDay: false,
      },
    ],
    reviewImgs: [reviewOne, reviewTwo, reviewThree]
  },
  {
    id: "3",
    isFavorited: false,
    hasBookedBefore: false,
    profileImages: [
      ThirdDoctor,
      firstDoctor,
      firstDoctor,
      firstDoctor,
      firstDoctor,
    ],
    name: "Dr. Aneesa Dahly",
    title: "Primary Care Doctor",
    location: "52067 Eanes Hook Suite 2PM",
    rating: 5.0,
    reviewCount: 99,
    insuranceProviders: ["Dyson", "Aetna", "Blue Cross"],
    showBookAgainButton: false,
    showBookAppointmentButton: true,
    calendar: [
      {
        day: "MON",
        date: "8",
        timeSlots: [
          { time: "8:00 AM", isSelected: false },
          { time: "9:00 AM", isSelected: false },
        ],
        hasMoreSlots: true,
        isSelectedDay: false,
      },
      {
        day: "TUE",
        date: "9",
        timeSlots: [
          { time: "8:00 AM", isSelected: false },
          { time: "8:20 AM", isSelected: true },
          { time: "9:00 AM", isSelected: false },
        ],
        hasMoreSlots: true,
        isSelectedDay: true,
      },
      {
        day: "WED",
        date: "10",
        timeSlots: [
          { time: "8:00 AM", isSelected: false },
          { time: "8:30 AM", isSelected: false },
          { time: "9:00 AM", isSelected: false },
        ],
        hasMoreSlots: true,
        isSelectedDay: false,
      },
      {
        day: "THU",
        date: "11",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "FRI",
        date: "12",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SUN",
        date: "13",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SAT",
        date: "14",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
    ],
    reviewImgs: [reviewOne, reviewTwo, reviewThree]
  },
  {
    id: "4",
    isFavorited: false,
    hasBookedBefore: false,
    initials: "OR",
    profileImages: [
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
      firstDoctor,
      firstDoctor,
      firstDoctor,
      firstDoctor,
    ],
    name: "Olivia Rhee",
    title: "Primary Care Doctor",
    location: "52067 Eanes Hook Suite 2PM",
    rating: 5.0,
    reviewCount: 99,
    insuranceProviders: ["Dyson", "Aetna", "Blue Cross"],
    showBookAgainButton: false,
    showBookAppointmentButton: false,
    calendar: [
      {
        day: "MON",
        date: "8",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "TUE",
        date: "9",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "WED",
        date: "10",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "THU",
        date: "11",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "FRI",
        date: "12",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SUN",
        date: "13",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
      {
        day: "SAT",
        date: "14",
        timeSlots: undefined,
        hasMoreSlots: false,
        isSelectedDay: false,
      },
    ],
    reviewImgs: [reviewOne, reviewTwo, reviewThree]
  },
];

// Event handlers for the mock data
export const mockEventHandlers = {
  onFavoriteToggle: (id: string) => {
    console.log(`Toggle favorite for doctor ${id}`);
  },
  onMoreInfo: (id: string) => {
    console.log(`Show more info for doctor ${id}`);
  },
  onBookAgain: (id: string) => {
    console.log(`Book again with doctor ${id}`);
  },
  onBookAppointment: (id: string) => {
    console.log(`Book appointment with doctor ${id}`);
  },
  onTimeSlotSelect: (id: string, day: string, time: string) => {
    console.log(`Select time slot ${time} on ${day} for doctor ${id}`);
  },
  onCalendarScroll: (direction: "left" | "right") => {
    console.log(`Scroll calendar ${direction}`);
  },
};
