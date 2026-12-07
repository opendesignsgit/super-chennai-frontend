import { useState, useEffect } from "react";
import "../assets/Css/HeroSlider.css";
import Search from "./Search";
import { Link } from "react-router-dom";

const slides = [
  // {
  //   type: "image",
  //   link: "https://docs.google.com/forms/d/e/1FAIpQLSdE7mzehrkb7M0dSSXg177_WhRPkWu3fdSMX7pmqqldlENQNg/viewform",
  //   image: "/images/HomePage-Images/Super-chennai-Banner.jpg",
  //   image1: "/images/HomePage-Images/Super-chennai-Banner-mobile.jpg",
  //   title: "First slide label",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },
  // {
  //   type: "image",
  //   link: "/reimagine-chennai-AI-art-challenge",
  //   image: "/images/HomePage-Images/ai-art-challenge-banner.jpg",
  //   image1: "/images/HomePage-Images/ai-art-challenge-mobile-banner.jpg",
  //   title: "AI art challenge",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  //   {
  //   type: "image",
  //   link: "contests/chennai-quiz",
  //   image: "/images/HomePage-Images/superchennai-quiz.jpg",
  //   image1: "/images/HomePage-Images/superchennai-quiz-b (2).jpg",
  //   title: "Superchennai-Quiz",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   type: "image",
  //   link: "https://youtube.com/live/D8hBf-lK57c?feature=share",
  //   image: "/images/conclave-banner.jpeg",
  //   image1: "/images/conclave-banner-mobile-banner.jpeg",
  //   title: "conclave evant",
  //   description: "conclave.",
  // },

  //  {
  //   type: "image",
  //   link: "arattai-with-aruna-sairam/carnatic-vocalist",
  //   image: "/images/aruna-innerpage.jpg",
  //   image1: "/images/mobile-aruna-main-insta.jpg",
  //   title: "arattai-with-aruna-sairam",
  //   description: "arattai-with-aruna-sairam",
  // },

  // {
  //   type: "image",
  //   link: "/events-in-chennai/credai-chennai-fairpro-2026",
  //   image: "/images/fairpro-homepagenbanner.jpeg",
  //   image1: "/images/mobile-banner-fairpro.jpeg",
  //   title: "Credai evant",
  //   description: "Credai.",
  // },

  //   {
  //   type: "image",
  //   link: "/arattai-with-jahabar-sadique/chai-kings-founder",
  //   image: "/images/desktop-banner-chaikings.jpeg",
  //   image1: "/images/mobile-banner-chaikings.jpeg",
  //   title: "Icon of the month in chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   type: "image",
  //   link: "/arattai-with-kamakoti/iit-madras-director",
  //   image: "/images/kamakoti-main-home.jpeg",
  //   image1: "/images/kamakoti-main-home-mobile.jpeg",
  //   title: "Icon of the month in chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   type: "image",
  //   link: "/day-to-deliver-quiz",
  //   image: "/images/herobanner-quiz.jpeg",
  //   image1: "/images/mobile-homepagebanner-quiz.jpeg",
  //   title: "Icon of the month in chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   type: "image",
  //   link: "/arattai-with-vivek-karunakaran/chennai-fashion-designer",
  //   image: "/images/vivek-homepage-banner.jpeg",
  //   image1: "/images/mobile-banner-vivek-mobile.jpeg",
  //   title: "Icon of the month in chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   type: "image",
  //   link: "/contest/hotshots-photography-contest",
  //   image: "/images/hompage-hotshots.jpeg",
  //   image1: "/images/mobile-size-banner-hotshots1.jpeg",
  //   title: "Icon of the month in chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  //  {
  //   image: "/images/margazhi-contest-home.jpg",
  //   link: "contest/margazhi-month-photography-contest",
  //   image1: "/images/margazhi-contest-home-m.jpg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/homepage-banner-gskvelu-t.jpeg",
  //   link: "/arattai-with-dr-gsk-velu/chennai-healthcare-entrepreneur",
  //   image1: "/images/gskvelu-mobile-banner.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/chasingcolors-texturewalk-homepage-banner.jpg",
  //   link: "https://summerfest.superchennai.com/events/chasing-colours-texture-walk",
  //   image1: "/images/CHASINGCOLORS-TEXTUREWALK-MOBILE-BANNER.jpg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  //  {
  //   image: "/images/homepage-banner-arratai-samitha.jpeg",
  //   link: "arattai-with-dr-samhitha-moturi/director-of-prashanth-hospitals",
  //   image1: "/images/arattai-inner-mouthri.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/kombucha-homepage-banner.jpg",
  //   link: "https://summerfest.superchennai.com/events/kombucha-chill",
  //   image1: "/images/KOMBUCHA-MOBILE-BANNER-.jpg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/sowmiya-swamynathan-home.jpeg",
  //   link: "/arattai-with-soumya-swaminathan/chief-scientist",
  //   image1: "/images/innerpage-sowmya-banner-mobile-home.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/homepage-desk-maja-quiz.jpeg",
  //   link: "/contest/majaa-quiz",
  //   image1: "/images/maja-quiz-banner-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/desk-homepage-photography-contest.jpeg",
  //   link: "/contest/chennai-summer-photography-contest",
  //   image1: "/images/desk-homepage-photography-contest-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/tvs-emerald.superchennai.jpeg",
  //   link: "arattai-with-bharathy-bhaskar/prominent-speaker",
  //   image1: "/images/TVS-Mobile-Superchennai.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/homepage-banner-arratai-home.jpeg",
  //   link: "arattai-with-bharathy-bhaskar/prominent-speaker",
  //   image1: "/images/mobile-home-bharathi.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/Baradwaj-review-desktop.jpeg",
  //   link: "arattai-with-baradwaj-rangan-film-critic",
  //   image1: "/images/Baradwaj-review.-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  //   {
  //   image: "/images/Karthik-Kumar-review.jpeg",
  //   link: "arattai-with-karthik-kumar/actor-comedian",
  //   image1: "/images/Karthik-Kumar-review-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  // {
  //   image: "/images/golu-backup.jpeg",
  //   link: "contest/navaratri-golu",
  //   image1: "/images/golu-backup-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  //   {
  //   image: "/images/Home Page Banner (Desktop) 2250 × 1162 px.jpg",
  //   link: "arattai-with-arun-jain/tech-visionary",
  //   image1: "/images/Arattai Inner Page (Mobile) 1080 x  1920 px.jpg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  {
    image: "/images/desktop-chennaiquiz.jpeg",
    link: "https://chenzquiz.superchennai.com/",
    image1: "/images/mobile-chennaiquiz.jpg",
    title: "chennai's surfing",
    description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  },

  //   {
  //   image: "/images/homepagearrataipadma.jpg",
  //   link: "/arattai-with-dr-padma-subrahmanyam/bharatanatyam-dancer",
  //   image1: "/images/mobilehomepagearrataipadma.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },



  

  {
    image: "/images/lets-talk-chennai-desktop.jpg",
    link: "https://letstalkchennai.com/",
    image1: "/images/lets-talk-chennai-desktop-mobile.jpg",
    title: "chennai's surfing",
    description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  },

  // {
  //   image: "/images/homepage-sairam.jpeg",
  //   link: "arattai-with-v-sriram/heritage-historian",
  //   image1: "/images/sairam-mobile.jpeg",
  //   title: "chennai's surfing",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },

  {
    image: "/images/HomePage-Images/banner-0.jpg",
    link: "#",
    image1: "/images/HomePage-Images/mobile-banner-1.jpg",
    title: "chennai's surfing",
    description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  },
  {
    image: "/images/HomePage-Images/banner-1.jpg",
    link: "#",
    image1: "/images/HomePage-Images/mobile-banner-2.jpg",
    title: "restaurants in chennai",
    description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  },

  {
    image: "/images/HomePage-Images/banner-2.jpg",
    link: "#",
    image1: "/images/HomePage-Images/mobile-banner-3.jpg",
    title: "Chennai Beach",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    image: "/images/HomePage-Images/banner-3.jpg",
    link: "#",
    image1: "/images/HomePage-Images/mobile-banner-4.jpg",
    title: "innovation in chennai",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  // {
  //   type: "image",
  //   link: "#",
  //   image: "/images/HomePage-Images/banner-4.jpg",
  //   image1: "/images/HomePage-Images/mobile-banner-5.jpg",
  //   title: "multi cuisine restaurant chennai",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },
  // {
  //   type: "image",
  //   link: "#",
  //   image: "/images/HomePage-Images/banner-5.jpg",
  //   image1: "/images/HomePage-Images/mobile-banner-5.jpg",
  //   title: "Chennai Work",
  //   description: "Nulla vitae elit libero, a pharetra augue mollis interdum.",
  // },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="herobannerSection">
        <div className="relative overflow-hidden mobileBanneerHeroSlider ">
          {slides.map((slide, index) => (
            <a href={slide.link} key={index}>
              <div
                key={index}
                className={`absolute w-full h-full transition-opacity duration-1000 ease-in-out ${
                  index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover DesktopBanner"
                />
                <img
                  src={slide.image1}
                  alt={slide.title}
                  className="w-full h-full object-cover MobileBanner"
                />
                <div className="absolute inset-0  flex flex-col justify-center items-center text-white text-center p-4"></div>
              </div>
            </a>
          ))}

          {slides.map((slide, index) => (
            <a href={slide.link} key={index}>
              <div
                key={index}
                className={`absolute w-full h-full transition-opacity duration-1000 ease-in-out ${
                  index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                {slide.type === "image" ? (
                  <>
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover DesktopBanner"
                    />
                    <img
                      src={slide.image1}
                      alt={slide.title}
                      className="w-full h-full object-cover MobileBanner"
                    />
                  </>
                ) : (
                  <video
                    className="w-full h-full object-cover"
                    src={slide.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                )}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-4"></div>
              </div>
            </a>
          ))}

          <div className="absolute bottom-19 left-1/2 -translate-x-1/2 flex gap-3 z-20 heroSliderDots">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-[32px] h-[7px] rounded-full transition-colors duration-300
                ${
                  current === i
                    ? "bg-[#995098]"
                    : "bg-[#b6bec5] hover:bg-[#995098]"
                }`}
                style={{ border: "none" }}
              ></button>
            ))}
          </div>
        </div>
        <div className="notHomePageSearch">
          <Search />
        </div>
      </div>
      {/* <div className="herobannerSection">
        <div className="relative w-full h-[105vh] overflow-hidden mobileBanneerHeroSlider">
          <video
            className="w-full h-full object-cover"
            src="/images/HomePage-Images/Banner-Video.mp4" // Replace with your video path
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-4"></div>
        </div>

        <div className="notHomePageSearch">
          <Search />
        </div>
      </div> */}
    </>
  );
}
