import { useState, useEffect, useRef } from "react";
import "../assets/Css/Invest.css";
import "../assets/Css/about.css";
import Search from "../Components/Search";
import InstagramReelsMarquee from "../Components/SocialChennai";
import Becameavolunteer from "../Components/BecameAVolunteer";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Utilitiesinchennai1 from "../Components/InvestSideBar";
import Whychennaitab from "../Components/whychennaitab";
import { Helmet } from "react-helmet-async";
import EventFunction from "./EventFunction";
import IconoftheMonthKamakotiSlider from "./IconoftheMonthKamakotiSlider";
import { AnimatePresence, motion } from "framer-motion";

export default function IconofthemonthPadmaSubrahmanyam() {
  const [scrollDir, setScrollDir] = useState("left");
  const navigate = useNavigate();

  const infoData = [
    {
      desc: "Dr. Padma Subrahmanyam began learning dance at a young age. Over the years, her interest grew into a lifelong journey involving performance, research, choreography, and teaching. She is now recognised as one of India's leading Bharatanatyam dancers and scholars.",
    },
    {
      desc: "Her contribution extends beyond the stage. Through her research on the ancient Natya Shastra and its 108 karanas, she explored the connection between classical dance movements and Indian temple sculptures. Her work also led to the development of Bharata Nrithyam, a dance form inspired by traditional Indian movement and artistic practices.",
    },
    {
      desc: "She began teaching dance at the age of 14 and has spent many years sharing her knowledge with students and fellow artists. Her contributions have been recognised through several prestigious honours, including the Padma Shri (1981), Padma Bhushan (2003), and Padma Vibhushan (2024).",
    },
    {
      desc: "Her journey reflects how traditional art can continue to grow while staying connected to its roots. Through her performances, research, and teaching, she has helped introduce Indian classical dance to new generations.",
    },
    {
      title: "Super Chennai Arattai: An Evening with Dr. Padma Subrahmanyam",
      desc: "Super Chennai's Arattai brought an opportunity to explore her experiences and contributions through an engaging conversation. The discussion covered Bharatanatyam, ancient dance traditions, the meaning behind classical movements, and the importance of preserving Indian cultural heritage.",
    },
    {
      title: "The Conversation Has Happened!",
      desc: "Dr. Padma Subrahmanyam joined Super Chennai's Arattai on 5 December 2026 for an in-person conversation about dance, culture, and her experiences in the world of Indian classical arts.",
    },
  ];

  const awardsData = [
    {
      title:
        "Padma Vibhushan (2024): Recognised for her outstanding contribution to Indian classical dance and culture.",
    },
    {
      title:
        "Padma Bhushan (2003): Honoured for her contribution to Bharatanatyam and the performing arts.",
    },
    {
      title:
        "Padma Shri (1981): Recognised for her work in Indian classical dance.",
    },
    {
      title:
        "Sangeet Natak Akademi Award (1983): Honoured for her achievements in the performing arts.",
    },
    {
      title:
        "Fukuoka Asian Cultural Prize (1994): Recognised internationally for her contribution to Asian culture.",
    },
    {
      title:
        "Aditya Vikram Birla Kala Shikhar Puraskar (2026): Recognised for her contribution to Indian art and culture.",
    },
    {
      title:
        "Bharata Nrithyam: Developed and popularised a dance style inspired by ancient Indian dance traditions.",
    },
    {
      title:
        "Natya Shastra Research: Completed doctoral research exploring the 108 karanas and their connection with temple sculptures and classical dance.",
    },
    {
      title:
        "Teaching & Institution Building: Contributed to dance education through Nrithyodaya, the institution founded by her father, filmmaker K. Subrahmanyam.",
    },
  ];

  const expendingData = [
    {
      description: [
        "Dr. Padma Subrahmanyam has played an important role in bringing India's",
        " traditional dance heritage to wider audiences.",
        "Her work in research, performance, and education continues to inspire ",
        "dancers and students.",
        "Her journey shows how cultural traditions can be preserved, " ,
        "shared, and carried forward through every generation.",
      ],
    },
  ];

  const lastScrollY = useRef(0);
  const bgTextRef = useRef(null);

  const PrevArrow = ({ onClick }) => (
    <div onClick={onClick} className="ExplorePageLeftButton"></div>
  );

  const NextArrow = ({ onClick }) => (
    <div className="ExplorePageRightButton" onClick={onClick}></div>
  );

  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2500,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1100,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      once: true,
    });
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current) {
        setScrollDir("left");
      } else {
        setScrollDir("right");
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let scrollAmount = 0;
    const speed = 0.9;
    let animationFrameId;
    let isPaused = false;

    const scrollList = () => {
      if (!isPaused && list.scrollHeight > list.clientHeight) {
        scrollAmount += speed;

        if (scrollAmount >= list.scrollHeight - list.clientHeight)
          scrollAmount = 0;

        list.scrollTop = scrollAmount;
      }
      animationFrameId = requestAnimationFrame(scrollList);
    };

    const handleMouseEnter = () => {
      isPaused = true;
    };

    const handleMouseLeave = () => {
      isPaused = false;
    };

    list.addEventListener("mouseenter", handleMouseEnter);
    list.addEventListener("mouseleave", handleMouseLeave);

    animationFrameId = requestAnimationFrame(scrollList);

    return () => {
      cancelAnimationFrame(animationFrameId);
      list.removeEventListener("mouseenter", handleMouseEnter);
      list.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [awardsData]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  const openModal = (image) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  const mockUpcomingEvents = [
    { id: 1, image: "/images/v-sriram-view1.jpg" },
    { id: 2, image: "/images/v-sriram-view2.jpg" },
    { id: 3, image: "/images/v-sriram-view3.jpg" },
    { id: 4, image: "/images/v-sriram-view4.jpg" },
    { id: 5, image: "/images/v-sriram-view5.jpg" },
    { id: 6, image: "/images/v-sriram-view6.jpg" },
    { id: 7, image: "/images/v-sriram-view7.jpg" },
    { id: 8, image: "/images/v-sriram-view8.jpg" },
    { id: 9, image: "/images/v-sriram-view9.jpg" },
  ];

  const carouselRef = useRef();
  const [x, setX] = useState(0);
  const slide = (direction) => {
    const cardWidth = 300;
    const gap = 40;
    const visibleWidth = window.innerWidth;
    const totalCardsWidth = mockUpcomingEvents.length * (cardWidth + gap);
    const maxX = -(totalCardsWidth - visibleWidth + gap);

    setX((prevX) => {
      if (direction === "left") {
        return Math.min(prevX + (cardWidth + gap), 0);
      } else if (direction === "right") {
        return Math.max(prevX - (cardWidth + gap), maxX);
      }
      return prevX;
    });
  };

  return (
    <>
      <Helmet>
        <title>Dr Padma Subrahmanyam's Timeless Legacy - Icon of the Month</title>
        <meta
          name="description"
          content="Dr Padma Subrahmanyam, a leading classical dancer and choreographer, has researched the 108 karanas of the Natya Shastra and has received three Padma awards."
        />
        <link rel="canonical" href="/icon-of-the-august-month-2026" />
      </Helmet>

      <div className="InvestPageId">
        <div
          className="VolunteerBgSection InvestBgSection notHome aboutBan"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="VolunteerMainContainer">
            <div className="volunteerSectionBanner">
              <div className="VolunteerBannerImage">
                <img
                  src="/images/padma-icon-of-the-month-inner-banner.jpg"
                  alt="Dr. Padma Subrahmanyam Banner"
                />
              </div>
            </div>
          </div>    
          <div className="notHomePageSearch">
            <Search />
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="400">
          <div className="InvestChennaiContainerFlex aboutIntro !pb-0">
            <div className="InvestChennaiContent text-center">
              <h2>
                <small>THE ART OF KEEPING TRADITION ALIVE</small>
              </h2>
              <p>
                Every art form has a story, and Dr. Padma Subrahmanyam&apos;s journey
                reflects a deep connection with India&apos;s cultural heritage.
                Through her dedication to Bharatanatyam, research, and teaching,
                she has helped bring traditional dance practices to wider
                audiences.
              </p>
            </div>

            <div
              className={`InvestTextBackground ${
                scrollDir === "right"
                  ? "scroll-rightInvestPage"
                  : "scroll-leftInvestPage"
              }`}
              ref={bgTextRef}
            >
              <p>Super &nbsp; Chennai &nbsp; Super &nbsp; Chennai</p>
            </div>
          </div>
        </div>

        {/* ABOUT SECTION */}

        <div
          className="newupdatewhychennai"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div className="workIntro">
            <h1 className="newupdatewhychennai">
              Dr. Padma Subrahmanyam: Her Life and Contribution to Dance
            </h1>
            <div className="section-container container max-w-7xl mx-auto px-4">
              <div className="section-left-image">
                <img
                  
                   src="/images/padma-icon-left.jpg"
                  alt="Dr. Padma Subrahmanyam Visual"
                />
              </div>

              <div className="section-right-content">
                {infoData.map((item, index) => (
                  <div className="info-item-block" key={index}>
                    <div className="info-text-block">
                      {item.title && <h3>{item.title}</h3>}
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AWARDS SECTION */}

        <section className="awards-section">
          <h2 className="awards-title">Awards &amp; Achievements</h2>
          <p className="awards-subtitle"></p>
          <div className="awards-container">
            <img
              style={{ boxShadow: "none" }}
              alt="Dr. Padma Subrahmanyam Achievements"
             src="/images/padma-icon-of-the-month-left.jpg"

            ></img>
            <div
              ref={listRef}
              className="awards-list max-h-140 overflow-y-auto"
              style={{
                scrollbarWidth: "thin",
              }}
            >
              {awardsData.map((award, index) => (
                <div key={index} className="awards-item">
                  {award.title}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY SHE INSPIRES / LEGACY SECTION */}

        <section className="awards-section expandingBrand">
          <div className="awards-container">
            <h2 className="section-title">
             Her Cultural Impact
            </h2>

            <div className="awards-list">
              {expendingData.map((item, index) => (
                <div key={index} className="awards-item">
                  <h5 className="award-title">{item.title}</h5>
                  {Array.isArray(item.description) ? (
                    item.description.map((desc, i) => (
                      <p key={i} className="award-description">
                        {desc}
                      </p>
                    ))
                  ) : (
                    <p className="award-description">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <InstagramReelsMarquee />
        <Becameavolunteer />
      </div>
    </>
  );
}