import { useEffect } from "react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function CarTreasureHunt2026() {
  const calculateTimeLeft = () => {
    const difference = +new Date("2027-01-17T08:30:00") - +new Date();
    if (difference > 0) {
      return {
        days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
          2,
          "0",
        ),
        hours: String(
          Math.floor((difference / (1000 * 60 * 60)) % 24),
        ).padStart(2, "0"),
        minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
          2,
          "0",
        ),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
      };
    }
    // Fallback static display matching the design if date has passed
    return { days: "14", hours: "06", minutes: "32", seconds: "18" };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const eventInfo = [
    {
      icon: "/images/cartreasurehunt2026/icons-color/calender.png",
      label: "Sunday,\nAugust 17,\n2025",
    },
    {
      icon: "/images/cartreasurehunt2026/icons-color/clock.png",
      label: "8:30 AM\n(Flag Off)",
    },
    {
      icon: "/images/cartreasurehunt2026/icons-color/timer.png",
      label: "Duration :\n2 Hours",
    },
    {
      icon: "/images/cartreasurehunt2026/icons-color/men.png",
      label: "Up to\n4 People\nper Car",
    },
    {
      icon: "/images/cartreasurehunt2026/icons-color/date.png",
      label: "₹1,250\nper Car",
    },
    {
      icon: "/images/cartreasurehunt2026/icons-color/map.png",
      label: "Lady Andal\nSchool,\nChetpet",
    },
  ];
  return (
    <>
      <section className="accaodomationBannerSection carquizbanner relative overflow-hidden">
        {/* Images */}
        <div className="relative z-0">
          <img
            className="eventsCalenderIamge hidden sm:block w-full"
            src="/images/cartreasurehunt2026/desktop-banner-car-treasure-new.jpg"
            alt="Super Chennai Quiz"
          />

          {/* Mobile Image */}
          <img
            className="block sm:hidden w-full"
            src="/images/cartreasurehunt2026/mobile-banner-car-treasure-new.jpg"
            alt="Super Chennai Quiz Mobile"
          />
        </div>

        <div className="accodoamationBannerContainer relative z-20">
          <div className="accodoamationBannerText"></div>
        </div>
      </section>

      <section className="w-full bg-white overflow-hidden font-sans ">
        <div className="backgroundfirstsectioncartreasure">
          <div className="max-w-6xl mx-auto px-6 pt-12 pb-6 text-left cartreasurepadding">
            <div className="text-center mb-6">
              <h2 className="sc-main-title !text-[#995098]">ABOUT THE EVENT</h2>
              <div className="w-35 h-1 bg-[#995098] rounded-full mx-auto mt-[-10px]"></div>
            </div>

            <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed font-medium">
              <p className="sc-description !max-w-[80%] !mt-10">
                Get ready, Chennai! This Madras Week, we’re hitting the streets
                for a one-of-a-kind Car Treasure Hunt that celebrates the
                stories, spirit, and soul of our city. It’s a chance to
                rediscover Chennai — its history, culture, hidden gems, and
                everyday charm — in a fun, road-bound adventure.
              </p>
              <p className="sc-description !max-w-[80%] !mt-5">
                An exciting, city-wide treasure hunt on wheels. Teams will drive
                across Chennai solving clues, completing quirky challenges, and
                discovering iconic spots — old, new, and hidden in plain sight.
              </p>
              <p className="sc-description !max-w-[80%] !mt-5">
                From local legends to cultural gems, this is your chance to
                explore Chennai like never before. Fun guaranteed. City pride
                unlocked.
              </p>
            </div>
          </div>
        </div>

        <div className="ctaaacountdown">
          <div className="max-w-4xl mx-auto px-6 py-10 text-center cartreasurepadding">
            {/* Heading with side lines */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-[3px] w-12 sm:w-24 bg-[#fff]"></span>
              <h3 className="sc-main-title !text-[#fff]">EVENT STARTS IN</h3>
              <span className="h-[3px] w-12 sm:w-24 bg-[#fff]"></span>
            </div>

            {/* Countdown Grid */}
            <div className="flex items-center justify-center divide-x-2 divide-[#995098] max-w-md mx-auto mb-10 countinghoursss">
              <div className="px-4 sm:px-6 flex-1">
                <div className="sc-main-title !text-[#ffffff9c] ">{timeLeft.days}</div>
                <div className="sc-description !text-[#ffffffbf]">DAYS</div>
              </div>

              <div className="px-4 sm:px-6 flex-1">
                <div className="sc-main-title !text-[#ffffff9c] ">{timeLeft.hours}</div>
                <div className="sc-description !text-[#ffffffbf]">HOURS</div>
              </div>

              <div className="px-4 sm:px-6 flex-1">
                <div className="sc-main-title !text-[#ffffff9c] ">{timeLeft.minutes}</div>
                <div className="sc-description !text-[#ffffffbf]">MINUTES</div>
              </div>

              <div className="px-4 sm:px-6 flex-1">
                <div className="sc-main-title !text-[#ffffff9c] ">{timeLeft.seconds}</div>
                <div className="sc-description !text-[#ffffffbf]">SECONDS</div>
              </div>
            </div>

            {/* Gradient Register Button */}
            <button className="inline-flex items-center justify-center gap-2 px-9 py-3 rounded-full bg-gradient-to-r from-[#4C0E72] via-[#9D1762] to-[#EC008C] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:opacity-95 active:scale-95 transition-all duration-200 cursor-pointer">
              <span className="!text-[#fff] sc-description">Register Now</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        <div className="relative w-full  text-white py-10 px-4 sm:px-8 overflow-hidden cartreasurepadding backgroundcartreasurenew">
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="h-[2px] w-12 sm:w-24 bg-[#995098]"></span>
              <h3 className="!text-[#995098] sc-main-title">EVENT DETAILS</h3>
              <span className="h-[2px] w-12 sm:w-24 bg-[#995098]"></span>
            </div>

            {/* 6 Info Columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8 lg:gap-y-0 text-center mt-10">
              {eventInfo.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center justify-start px-3 gap-0 ${
                      idx !== eventInfo.length - 1
                        ? "lg:border-r lg:border-[#995098]/100"
                        : ""
                    }`}
                  >
                    {/* <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white mb-2.5 stroke-[1.75]" /> */}
                    <img
                      src={item.icon}
                      alt=""
                      className="lg:w-[90px] h-[90px]"
                    />
                    <p className="!text-[#995098] sc-description">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
