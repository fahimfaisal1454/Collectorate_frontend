import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

// Local images (adjust paths if needed)
import imgClassroom from "../../assets/images/carousel/classroom.jpeg"
import imgAssembly from "../../assets/images/carousel/assembly.jpeg"
import imgInauguration from "../../assets/images/carousel/inno.jpeg"
import imgFeb21a from "../../assets/images/carousel/21.jpeg"
import imgFeb21b from "../../assets/images/carousel/21feb.jpeg"
import imgPohelaBoishakh from "../../assets/images/carousel/14april.jpeg"


export default function CarouselSection() {
  const images = [
    {
      src: imgClassroom,
      caption: "শ্রেণিকক্ষে শিক্ষার্থীদের উপস্থিতি",
    },
    {
      src: imgAssembly,
      caption: "সকালের সমাবেশের দৃশ্য",
    },
    {
      src: imgInauguration,
      caption: "প্রতিষ্ঠানের বার্ষিক ক্রীড়া প্রতিযোগিতা উদ্বোধন",
    },
    {
      src: imgFeb21a,
      caption: "২১শে ফেব্রুয়ারি শহীদ মিনারে শ্রদ্ধা নিবেদন",
    },
    {
      src: imgFeb21b,
      caption: "আন্তর্জাতিক মাতৃভাষা দিবসে শ্রদ্ধাঞ্জলি",
    },
    {
      src: imgPohelaBoishakh,
      caption: "পহেলা বৈশাখ উদযাপন ও বর্ষবরণ",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto mt-4 py-5">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        transitionTime={600}
      >
        {images.map((item, index) => (
          <div key={index} className="h-[300px] md:h-[450px] bg-black">
            <img
              src={item.src}
              alt={item.caption}
              className="w-full h-full object-cover object-center"
            />
            <p className="legend">{item.caption}</p>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
