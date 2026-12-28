import { PhotoSlideshow, type SlideItem } from "@/components/PhotoSlideshow";

const SLIDES: readonly SlideItem[] = [
  {
    src: "/images/about-innovation.jpg",
    alt: "BMNP team at Ministry of Education Innovation Cell and AICTE event",
    caption: "Ministry of Education Innovation Cell & AICTE event",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/about-cimphony.jpg",
    alt: "BMNP stage presentation at CIMPHONY 2024",
    caption: "CIMPHONY 2024",
    width: 1280,
    height: 650,
  },
  {
    src: "/images/about-gathering.jpg",
    alt: "BMNP founders at a startup gathering",
    caption: "At a startup gathering",
    width: 2000,
    height: 1584,
  },
];

export function AboutSlideshow() {
  return <PhotoSlideshow slides={SLIDES} ariaLabel="BMNP journey photos" />;
}
