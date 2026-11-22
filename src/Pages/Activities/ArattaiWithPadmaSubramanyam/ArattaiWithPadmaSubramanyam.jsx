import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { API_BASE_URL_API } from "../../../../config";

export default function ArattaiWithPadmaSubramanyam() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        countryCode: "+91",
        otp: "",
        age: "",
        gender: "",
        organisation: "",
    });

    const [showRegisterPopup, setShowRegisterPopup] = useState(false);

    const sanitize = (v = "") => v.replace(/[<>]/g, "");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
    };

    /* ================= SEND OTP ================= */
    const sendOtp = async () => {
        if (!form.phone) {
            toast.error("Enter phone number");
            return;
        }

        try {
            setLoading(true);

            // TODO: still posts to Karthik Kumar's endpoints (here and in verify-otp below), so
            // Padma registrations land in his list. Switch once the Express API has a Padma route.
            await axios.post(
                `${API_BASE_URL_API}/arattai-karthik-kumar/arattai-karthik-kumar/send-otp`,
                {
                    phone: `${form.countryCode}${form.phone}`,
                },
            );

            setOtpSent(true);
            toast.success("OTP sent successfully");
        } catch (err) {
            toast.error("Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    /* ================= SUBMIT ================= */
    const submitArattaiForm = async (e) => {
        e.preventDefault();

        if (!otpSent || !form.otp) {
            toast.error("Please verify mobile number");
            return;
        }

        if (!form.age || !form.gender) {
            toast.error("Age and Gender are required");
            return;
        }

        const payload = {
            name: sanitize(form.name),
            email: form.email,
            phone: `${form.countryCode}${form.phone}`,
            otp: form.otp,
            age: form.age,
            gender: form.gender,
            organisation: form.organisation || null,
        };

        try {
            setLoading(true);

            await axios.post(
                `${API_BASE_URL_API}/arattai-karthik-kumar/arattai-karthik-kumar/verify-otp`,
                payload,
            );

            toast.success("Registration successful!");

            setForm({
                name: "",
                email: "",
                phone: "",
                countryCode: "+91",
                otp: "",
                age: "",
                gender: "",
                organisation: "",
            });

            navigate("/thank-you", { state: { from: "padma-subrahmanyam" } });
        } catch (err) {
            toast.error(err?.response?.data?.message || "OTP verification failed");
        } finally {
            setLoading(false);
        }
    };

    /* ================= SEO & SCHEMA ================= */
    const arattaiSchema = [
        {
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Arattai with Dr. Padma Subrahmanyam",
            description:
                "Super Chennai Arattai with Dr. Padma Subrahmanyam, Padma Vibhushan Bharatanatyam icon, on her journey from Natya Shastra’s 108 karanas to Bharata Nrithyam.",
            image:
                "https://www.superchennai.com/images/arratai-padma-priya.jpg",
            // Time from the banner ("05th Dec, 10:00 AM onwards"). TODO: add the venue once confirmed.
            startDate: "2026-12-05T10:00+05:30",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: {
                "@type": "Place",
                name: "Chennai",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Chennai",
                    addressCountry: "IN",
                },
            },
            performer: {
                "@type": "Person",
                name: "Dr. Padma Subrahmanyam",
            },
        },
    ];

    const registerRef = useRef(null);

    const scrollToRegister = () => {
        registerRef.current?.scrollIntoView({ behavior: "smooth" });
    };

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

    /* ================= GALLERY IMAGES ================= */
    // const mockUpcomingEvents = Array.from({ length: 17 }, (_, index) => ({
    //   id: index + 1,
    //   image: `/images/Karthik-Kumar/Karthik-Kumar (${index + 1}).jpg`,
    // }));
    const mockUpcomingEvents = [
        { id: 1, image: "/images/arattaiwithkarthikumar/img1.jpg" },
        { id: 2, image: "/images/arattaiwithkarthikumar/img2.jpg" },
        { id: 3, image: "/images/arattaiwithkarthikumar/img3.jpg" },
        { id: 4, image: "/images/arattaiwithkarthikumar/img4.jpg" },
        { id: 5, image: "/images/arattaiwithkarthikumar/img5.jpg" },
        { id: 6, image: "/images/arattaiwithkarthikumar/img6.jpg" },
        { id: 7, image: "/images/arattaiwithkarthikumar/img7.jpg" },
        { id: 8, image: "/images/arattaiwithkarthikumar/img8.jpg" },
        { id: 9, image: "/images/arattaiwithkarthikumar/img9.jpg" },
        { id: 10, image: "/images/arattaiwithkarthikumar/img10.jpg" },
        { id: 11, image: "/images/arattaiwithkarthikumar/img11.jpg" },
        { id: 12, image: "/images/arattaiwithkarthikumar/img12.jpg" },
        { id: 13, image: "/images/arattaiwithkarthikumar/img13.jpg" },
        { id: 14, image: "/images/arattaiwithkarthikumar/img14.jpg" },
        { id: 15, image: "/images/arattaiwithkarthikumar/img15.jpg" },
        { id: 16, image: "/images/arattaiwithkarthikumar/img16.jpg" },
    ];

    const [scrollDir, setScrollDir] = useState("left");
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
            <ToastContainer position="top-center" style={{ zIndex: 100000 }} />

            <Helmet>
                <title>
                    Arattai with Dr. Padma Subrahmanyam | Bharatanatyam Dancer
                </title>
                <meta
                    name="description"
                    content="Super Chennai Arattai with Dr. Padma Subrahmanyam, Padma Vibhushan Bharatanatyam icon, on her journey from Natya Shastra’s 108 karanas to Bharata Nrithyam."
                />
                <script type="application/ld+json">
                    {JSON.stringify(arattaiSchema)}
                </script>
                <link
                    rel="canonical"
                    href={`${typeof window !== "undefined" ? window.location.origin : ""}/arattai-with-dr-padma-subrahmanyam/bharatanatyam-dancer`}
                />
            </Helmet>

            {/* ================= BANNER ================= */}
            <section
                className="accaodomationBannerSection relative overflow-hidden cursor-pointer"
                onClick={scrollToRegister}
            >
                <img
                    className="hidden sm:block w-full"
                    src="/images/arratai-padma-priya.jpg"
                    alt="Arattai Event with Dr. Padma Subrahmanyam"
                />
                <img
                    className="block sm:hidden w-full"
                    src="/images/artta--newww.jpeg"
                    alt="Arattai Event with Dr. Padma Subrahmanyam"
                />
            </section>

            {/* ================= CONTENT ================= */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6 lg:px-0">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="InvestChennaiContent-conclaves">
                            <h1 className="text-center hidden">Arattai with Dr. Padma Subrahmanyam</h1>
                            <h3>Arattai with Dr. Padma Subrahmanyam</h3>
                            <p className="text-gray-600 text-justify md:text-left leading-6 mb-6">
                                Some stories are best experienced through the art, wisdom, and memories they carry. In Chennai, where culture is woven into everyday life, Bharatanatyam is more than a dance form—it is a living expression of our heritage. Few have dedicated their lives to exploring its depth as Dr. Padma Subrahmanyam has.
                            </p>
                            <p className="text-gray-600 text-justify md:text-left leading-6 mb-6">
                                A celebrated dancer, choreographer, researcher, Indologist, and author, Dr. Padma Subrahmanyam has spent decades uncovering the deeper language of Indian classical dance. Through her research on the Natya Shastra and its 108 karanas, she has brought ancient traditions into a contemporary understanding, developing Bharata Nrithyam and creating a bridge between history, sculpture, movement, and performance.
                            </p>
                            <p className="text-gray-600 text-justify md:text-left leading-6 mb-6">
                                From stepping into the world of dance at a young age to receiving some of India's highest honours, her journey is one of dedication, discovery, and a deep connection to India's artistic roots. A recipient of the Padma Shri (1981), Padma Bhushan (2003), and Padma Vibhushan (2024), she has also been honoured with the Sangeet Natak Akademi Award and the Fukuoka Arts and Culture Prize. Her work continues to inspire dancers, scholars, and admirers of Indian culture across generations.
                            </p>
                            <p className="text-gray-600 text-justify md:text-left leading-6 mb-6">
                                This Arattai promises a conversation beyond the stage—about the stories held within a movement, the beauty of our cultural traditions, the evolution of classical dance, and the ideas that keep art timeless. Join Super Chennai for an enriching Arattai with Dr. Padma Subrahmanyam, celebrating a life devoted to understanding, preserving, and reimagining India's cultural heritage.
                            </p>
                        </div>

                        {/* REGISTER CALL TO ACTION */}
                        <div
                            className="flex flex-col items-center text-center space-y-4 py-10"
                            ref={registerRef}
                        >
                            <p className="text-rose-600 font-semibold tracking-wide">
                                Limited Seats Only • Register Now
                            </p>
                            <h2 className="themelink-color formheadingtheme-arattai leading-tight md:leading-normal">
                                Join Us for a Conversation with{" "}
                                <br className="block md:hidden" />
                                Dr. Padma Subrahmanyam
                            </h2>
                            <p className="text-gray-600 text-lg">
                                On 05<sup>th</sup> Dec
                            </p>
                            <div className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500/90 to-rose-600/90 text-white font-semibold tracking-wide rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-rose-400/50 backdrop-blur-sm animate-pulse-slow">
                                <span
                                    className="relative z-10 flex items-center gap-2 cursor-pointer"
                                    onClick={() => setShowRegisterPopup(true)}
                                >
                                    <div className="w-3 h-3 bg-white/20 rounded-full animate-ping"></div>
                                    Register Now
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-rose-400/50 to-pink-400/50 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= GALLERY ================= */}
            {/* <div className="EventsCalendarMainSection mb-10">
        <div
          className={`EventsCalenderBackground ${
            scrollDir === "right"
              ? "Utilitiesscroll-right"
              : "Utilitiesscroll-left"
          }`}
        >
          <p>Gallery &nbsp; Gallery &nbsp; Gallery &nbsp;</p>
          <p>Gallery &nbsp; Gallery &nbsp; Gallery &nbsp;</p>
        </div>

        <div className="container max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center EventsCalendarTitleMain">
          <h2>Media Highlights</h2>
          <p>
            A collection of stage highlights, key interactions, audience Q&amp;A
            moments, and felicitation memories from Arattai with Karthik
            Rangan.
          </p>
        </div>

        <div className="overflow-hidden py-17 cardMobileSection">
          <div className="relative">
            <div className="absolute top-0 left-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
            <div className="absolute top-0 right-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>

            <motion.div
              ref={carouselRef}
              className="flex gap-10 cursor-grab active:cursor-grabbing cardsMobileSection"
              drag="x"
              dragConstraints={{
                right: 0,
                left: -(mockUpcomingEvents.length * 340 - window.innerWidth),
              }}
              animate={{ x }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {mockUpcomingEvents.map((card) => (
                <div
                  key={card.id}
                  className="EventsCalendarCardSection min-w-[300px] h-[350px] bg-white"
                  onClick={() => openModal(card.image)}
                >
                  <img
                    src={card.image}
                    alt="Karthik Kumar Gallery"
                    className="w-full h-[350px] object-cover rounded-t-md"
                  />
                </div>
              ))}
            </motion.div>
            <div className="EventsCalenderButtons flex justify-center">
              <button
                onClick={() => slide("left")}
                className="EventsCalenderLeftButton"
              ></button>
              <button
                onClick={() => slide("right")}
                className="EventsCalenderRightButton"
              ></button>
            </div>
          </div>

          {isModalOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 z-[9999]"
              onClick={closeModal}
            >
              <img
                src={modalImage}
                alt="Full view"
                className="max-h-[90%] max-w-[90%] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <button
                className="absolute top-5 right-5 text-white text-2xl font-bold"
                onClick={closeModal}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div> */}


            <AnimatePresence>
                {showRegisterPopup && (
                    <motion.div
                        className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center px-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowRegisterPopup(false)}
                    >
                        <motion.div
                            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl relative"
                            initial={{ scale: 0.85, y: 40, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 40, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowRegisterPopup(false)}
                                className="absolute top-4 right-4 text-2xl font-bold text-gray-600"
                            >
                                ×
                            </button>

                            <form
                                onSubmit={submitArattaiForm}
                                className="p-6 md:p-10 space-y-4 max-h-[90vh] overflow-y-auto"
                            >
                                <h2 className="themelink-color formheadingtheme text-center">
                                    Register to express interest
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        name="name"
                                        placeholder="Name *"
                                        className="border p-3 rounded-lg"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email *"
                                        className="border p-3 rounded-lg"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />

                                    <input
                                        name="organisation"
                                        placeholder="Organisation / Institution (optional)"
                                        className="border p-3 rounded-lg"
                                        value={form.organisation}
                                        onChange={handleChange}
                                    />

                                    <div className="relative">
                                        <input
                                            name="phone"
                                            placeholder="Enter 10 digit mobile number *"
                                            className="border p-3 pr-28 rounded-lg w-full"
                                            value={form.phone}
                                            onChange={handleChange}
                                            maxLength={10}
                                            disabled={otpSent}
                                            required
                                        />

                                        {!otpSent && (
                                            <button
                                                type="button"
                                                onClick={sendOtp}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 
                    bg-[#8b3c82] text-white text-sm px-4 py-2 rounded-md"
                                            >
                                                Send OTP
                                            </button>
                                        )}
                                    </div>

                                    {otpSent && (
                                        <input
                                            name="otp"
                                            placeholder="Enter OTP *"
                                            className="border p-3 rounded-lg"
                                            value={form.otp}
                                            onChange={handleChange}
                                            required
                                        />
                                    )}

                                    <input
                                        type="number"
                                        name="age"
                                        placeholder="Age *"
                                        className="border p-3 rounded-lg"
                                        value={form.age}
                                        onChange={handleChange}
                                        required
                                    />

                                    <select
                                        name="gender"
                                        className="border p-3 rounded-lg"
                                        value={form.gender}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Gender *</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-lg font-semibold theme-button-full"
                                >
                                    {loading ? "Processing..." : "Submit"}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* <div className="EventsCalendarMainSection mb-10 lg:!pt-5">
                <div
                    className={`EventsCalenderBackground ${scrollDir === "right"
                        ? "Utilitiesscroll-right"
                        : "Utilitiesscroll-left"
                        }`}
                >
                    <p>Gallery &nbsp; Gallery &nbsp; Gallery &nbsp;</p>
                    <p>Gallery &nbsp; Gallery &nbsp; Gallery &nbsp;</p>
                </div>


                <div className="container max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center EventsCalendarTitleMain">
                    <h2>Media Highlights</h2>
                    <p>
                        A collection of stage highlights, speaker sessions, interactions,
                        and memento-giving moments from the conclave.
                    </p>
                </div>

                <div className="overflow-hidden py-17 cardMobileSection">
                    <div className="relative">
                        <div className="absolute top-0 left-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
                        <div className="absolute top-0 right-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>



                        <motion.div
                            ref={carouselRef}
                            className="flex gap-10 cursor-grab active:cursor-grabbing cardsMobileSection"
                            drag="x"
                            dragConstraints={{
                                right: 0,
                                left: -(mockUpcomingEvents.length * 340 - window.innerWidth),
                            }}
                            animate={{ x }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            {mockUpcomingEvents.map((card) => (
                                <div
                                    key={card.id}
                                    className="EventsCalendarCardSection min-w-[300px] h-[350px] bg-white"
                                    onClick={() => openModal(card.image)}
                                >
                                    <img
                                        src={card.image}
                                        alt="Gallery"
                                        className="w-full h-[350px] object-cover rounded-t-md"
                                    />
                                </div>
                            ))}
                        </motion.div>
                        <div className="EventsCalenderButtons flex justify-center  ">
                            <button
                                onClick={() => slide("left")}
                                className="EventsCalenderLeftButton"
                            ></button>
                            <button
                                onClick={() => slide("right")}
                                className="EventsCalenderRightButton"
                            ></button>
                        </div>
                    </div>

                    {isModalOpen && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 z-[9999]"
                            onClick={closeModal}
                        >
                            <img
                                src={modalImage}
                                alt="Full view"
                                className="max-h-[90%] max-w-[90%] object-contain rounded-lg"
                                onClick={(e) => e.stopPropagation()}
                            />
                            <button
                                className="absolute top-5 right-5 text-white text-2xl font-bold cursor-pointer"
                                onClick={closeModal}
                            >
                                ×
                            </button>
                        </div>
                    )}
                </div>
            </div> */}
        </>
    );
}
