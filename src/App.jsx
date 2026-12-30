import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import CostLivinginChennai from "../src/Pages/CostOfLiving";
import HomePage from "../src/Pages/HomePage";
import Innovate from "../src/Pages/Innovate";
import Invest from "../src/Pages/Invest";
import Live from "../src/Pages/Live";
import Visit from "../src/Pages/VisitPage";
import Volunteer from "../src/Pages/Volunteer";
import Work from "../src/Pages/Work";
import "./App.css";
import axios from "axios";

import EducationNew from "./Components/EducationNew";
import HeaderWithMegaMenu from "./Components/ExampleMegamenu";
import Footer from "./Components/Footer";
import MenuBar from "./Components/MenuBar";
import Technologynewchennai from "./Components/TechnologyNew";
import Culturereligiousattractions from "./Pages/SubPages/LivePages/Culturereligiousattractions";
import EducationInstitutions from "./Pages/SubPages/LivePages/EducationInstitutions";
import EmploymentinChennai from "./Pages/SubPages/LivePages/EmploymentinChennai";
import FutureGrowthDevelopment from "./Pages/SubPages/LivePages/FutureGrowthDevelopment";
import Healthcare from "./Pages/SubPages/LivePages/Healthcare";
import Neighbourhood from "./Pages/SubPages/LivePages/Neighbourhood";

import ChennaiNeighbourhood from "./Pages/ChennaiNeighbourhoods/pages/Neighbourhood";
import ChennaiNeighbourhoodDetail from "./Pages/ChennaiNeighbourhoods/pages/NeighbourhoodDetails";
import NeighbourhoodCategory from "./Pages/ChennaiNeighbourhoods/pages/NeighbourhoodCategory";
import NeighbourhoodItemDetail from "./Pages/ChennaiNeighbourhoods/pages/NeighbourhoodItemDetail";

import QualityofLife from "./Pages/SubPages/LivePages/QualityofLife";
import Recreation from "./Pages/SubPages/LivePages/Recreation";
import ResidencyPropertyRentBuyinChennai from "./Pages/SubPages/LivePages/ResidencyPropertyRentBuyinChennai";

import Living from "./Pages/SubPages/LivePages/Living";
import Residency from "./Pages/SubPages/LivePages/Residency";
import Transportation from "./Pages/SubPages/LivePages/Transportation";
import Transportationchennai from "./Pages/SubPages/LivePages/Transportation-chennai";

//##################### NEWLY ADEDD  ###################################
import { Navigate } from "react-router-dom";

import Chengalpattu from "./Pages/SubPages/LivePages/Chengalpattu";
import Kanchipuram from "./Pages/SubPages/LivePages/Kanchipuram";
import Pondicherry from "./Pages/SubPages/LivePages/Pondicherry";
import Sriperumbudur from "./Pages/SubPages/LivePages/Sriperumbudur";
import Tirupati from "./Pages/SubPages/LivePages/Tirupati";
import Vellore from "./Pages/SubPages/LivePages/Vellore";
import CareerGrowth from "./Pages/SubPages/WorkPages/CareerGrowth";
import CoworkingSpaces from "./Pages/SubPages/WorkPages/CoworkingSpaces";
import Networking from "./Pages/SubPages/WorkPages/Networking";
import PG from "./Pages/SubPages/WorkPages/PG";
import SalariesBenefits from "./Pages/SubPages/WorkPages/SalariesBenefits";
import Unicorns from "./Pages/SubPages/WorkPages/Unicorns";
import WorkLifeBalance from "./Pages/SubPages/WorkPages/WorkLifeBalance";
import AgriTechinChennai from "./Pages/SubPages/InnovatePages/AgriTech-in-Chennai";
import AIinChennai from "./Pages/SubPages/InnovatePages/AI-in-Chennai";
import ARVRchennai from "./Pages/SubPages/InnovatePages/AR-VR-chennai";
import AutoTechinChennai from "./Pages/SubPages/InnovatePages/AutoTech-in-Chennai";
import BlockchaininChennai from "./Pages/SubPages/InnovatePages/Blockchain-in-Chennai";
import EduTechinChennai from "./Pages/SubPages/InnovatePages/EduTech-in-Chennai";
import EVMobilityinChennai from "./Pages/SubPages/InnovatePages/EV-Mobility-in-Chennai";
import HealthTechinChennai from "./Pages/SubPages/InnovatePages/Health-Tech-in-Chennai";
import ItandSoftwareCompanies from "./Pages/SubPages/InnovatePages/It-and-Software-Companies";
import RoboticsinChennai from "./Pages/SubPages/InnovatePages/Robotics-in-Chennai";
import SmartCity from "./Pages/SubPages/InnovatePages/Smart-City";
import ThreeDPrintinginChennai from "./Pages/SubPages/InnovatePages/ThreeD-Printing-in-Chennai";
import ChennaiQuiz from "./Pages/Activities/ChennaiQuiz/ChennaiQuiz";
import QuizForm from "./Pages/Activities/ChennaiQuiz/QuizForm";
import QuizFormCheckout from "./Pages/Activities/ChennaiQuiz/QuizFormCheckout";
import EventsHome from "./Pages/Events";
import EventDetailPage from "./Pages/Events/EventsDetails";
import EventsPage from "./Pages/Events/EventsPage";
import Automotive from "./Pages/SubPages/InvestPages/Automotive";
import ChennaiAutoMotiveEv from "./Pages/SubPages/InvestPages/ChennaiAutomotiveEv";
import ChennaiRealEstate from "./Pages/SubPages/InvestPages/ChennaiRealEstate";
import DeepTechAIStartupsinChennai from "./Pages/SubPages/InvestPages/DeepTech-AI-Startups-in-Chennai";
import DeepTechAIRI from "./Pages/SubPages/InvestPages/DeeptechAiRandD";
import EduTech from "./Pages/SubPages/InvestPages/EduTech";
import InvestEventsChennai from "./Pages/SubPages/InvestPages/InvestEventsChennai";
import InvestExhibitionsChennai from "./Pages/SubPages/InvestPages/InvestExhibitionsChennai";
import InvestFormalitiesRegulationsChennai from "./Pages/SubPages/InvestPages/InvestFormalitiesRegulationsChennai";
import InvestFranchiseChennai from "./Pages/SubPages/InvestPages/InvestFranchiseChennai";
import InvestGovernmentInitiativesChennai from "./Pages/SubPages/InvestPages/InvestGovernmentInitiativesChennai";
import InvestNewsChennai from "./Pages/SubPages/InvestPages/InvestNewsChennai";
import InvestRealEstateChennai from "./Pages/SubPages/InvestPages/InvestRealEstateChennai";
import InvestRenewableEnergyChennai from "./Pages/SubPages/InvestPages/InvestRenewableEnergyChennai";
import InvestRetirementChennai from "./Pages/SubPages/InvestPages/InvestRetirementChennai";
import InvestStartupsChennai from "./Pages/SubPages/InvestPages/InvestStartupsChennai";
import WhyChennai from "./Pages/SubPages/InvestPages/WhyChennai";
import Accomodation from "./Pages/SubPages/VisitPages/Accomodation";
import Conferences from "./Pages/SubPages/VisitPages/Conferences";
import Events from "./Pages/SubPages/VisitPages/Events";
import Food from "./Pages/SubPages/VisitPages/Food";
import Hiddengems from "./Pages/SubPages/VisitPages/Hiddengems";
import Itinerary from "./Pages/SubPages/VisitPages/Itinerary";
import MexicanCuisineinChennai from "./Pages/SubPages/VisitPages/Mexican-Cuisine-in-Chennai";
import Placestovisit from "./Pages/SubPages/VisitPages/Placestovisit";
import Shopping from "./Pages/SubPages/VisitPages/Shopping";
import Thingstodo from "./Pages/SubPages/VisitPages/Thingstodo";
import Traveltips from "./Pages/SubPages/VisitPages/Traveltips";
import Wellness from "./Pages/SubPages/VisitPages/Wellness";
import TrendingDetails from "./Components/TrendingDetails";
import EventsDetails from "./Pages/EventsDetails";
import NightLifeInChennai from "./Pages/SubPages/VisitPages/ChennaiNightLife";
import Luxuryhotels from "./Pages/SubPages/VisitPages/Luxuryhotels";
import RestaurantsInChennai from "./Pages/SubPages/VisitPages/RestaurantsInChennai";

import SportsInChennai from "./Pages/SubPages/VisitPages/SportInChennai";
import EmploymentBusinessPermits from "./Pages/SubPages/WorkPages/EmploymentBusinessPermits";
import SearchResults from "./Components/SearchResults";
import EventsChennaiBusinessNetwork from "./Pages/SubPages/EventsPages/EventsChennaiBusinessNetwork";
import EventsImman from "./Pages/SubPages/EventsPages/EventsImman";
import EventsSpeed from "./Pages/SubPages/EventsPages/EventsSpeed";
import EventsStartups from "./Pages/SubPages/EventsPages/EventsStarups";
import EventsStrangersMeet from "./Pages/SubPages/EventsPages/EventsStranger";
import EventsTechInnovaters from "./Pages/SubPages/EventsPages/EventsTechInnovaters";
import EventsVishal from "./Pages/SubPages/EventsPages/EventsVishal";
import FintechChennai from "./Pages/SubPages/InvestPages/Fintech-in-Chennai";
import ItChennai from "./Pages/SubPages/InvestPages/It-Chennai";
import AromaticBurmeseCurries from "./Pages/SubPages/VisitPages/AromaticBurmeseCurries";
import AromaticThaiCurries from "./Pages/SubPages/VisitPages/AromaticThaiCurries";
import AuthenticChineseMains from "./Pages/SubPages/VisitPages/AuthenticChineseMains";
import BreakfastTiffinStaples from "./Pages/SubPages/VisitPages/BreakfastTiffinStaples";
import BudgetStays from "./Pages/SubPages/VisitPages/BudgetStays";
import ChennaiEntertainment from "./Pages/SubPages/VisitPages/ChennaiEntertainment";
import ChennaiHealthcare from "./Pages/SubPages/VisitPages/ChennaiHealthcare";
import ChennaiNetworks from "./Pages/SubPages/VisitPages/ChennaiNetwork";
import ChennaiSports from "./Pages/SubPages/VisitPages/ChennaiSports";
import ChineseCuisineinChennai from "./Pages/SubPages/VisitPages/Chinese-Cuisine-in-Chennai";
import ClassicEuropeanDishes from "./Pages/SubPages/VisitPages/ClassicEuropeanDishes";
import ClassicItalianFlavors from "./Pages/SubPages/VisitPages/ClassicItalianFlavors";
import CoastalandReginalSpecialist from "./Pages/SubPages/VisitPages/CoastalandReginalSpecilalist";
import ContinentalCuisineinChennai from "./Pages/SubPages/VisitPages/Continental-Cuisine-in-Chennai";
import DelicateJapaneseSushi from "./Pages/SubPages/VisitPages/DelicateJapaneseSushi";
import DimSumandNoodles from "./Pages/SubPages/VisitPages/DimSumandNoodles";
import FlavorfulBurmeseSoups from "./Pages/SubPages/VisitPages/FlavorfulBurmeseSoups";
import FragrantMalaysianRiceDishes from "./Pages/SubPages/VisitPages/FragrantMalaysianRiceDishes";
import FreshMediterraneanSalads from "./Pages/SubPages/VisitPages/FreshMediterraneanSalads";
import GlobalContinentalFlavors from "./Pages/SubPages/VisitPages/GlobalContinentalFlavors";
import GrilledMediterraneanSpecialties from "./Pages/SubPages/VisitPages/GrilledMediterraneanSpecialties";
import HeartyMexicanBurritos from "./Pages/SubPages/VisitPages/HeartyMexicanBurritos";
import ItalianCuisineinChennai from "./Pages/SubPages/VisitPages/Italian-Cuisine-in-Chennai";
import MalaysianFlavorsinChennai from "./Pages/SubPages/VisitPages/Malaysian-Flavors-in-Chennai";
import Midrangehotels from "./Pages/SubPages/VisitPages/Midrangehotels";
import NorthIndianRestaurantsinChennai from "./Pages/SubPages/VisitPages/North-Indian-Restaurants-in-Chennai";
import PlacetoVisitAncientTemples from "./Pages/SubPages/VisitPages/Place-to-Visit-Ancient-Temples";
import PlacetoVisitArtistsVillages from "./Pages/SubPages/VisitPages/Place-to-Visit-Artists-Villages";
import PlacetoVisitBotanicalGardens from "./Pages/SubPages/VisitPages/Place-to-Visit-Botanical-Gardens";
import PlacetoVisitCulturalFoundations from "./Pages/SubPages/VisitPages/Place-to-Visit-Cultural-Foundations";
import PlacetoVisitHistoricFort from "./Pages/SubPages/VisitPages/Place-to-Visit-Historic-Fort";
import PlacetoVisitModernMalls from "./Pages/SubPages/VisitPages/Place-to-Visit-Modern-Malls";
import PlacetoVisitStateMuseum from "./Pages/SubPages/VisitPages/Place-to-Visit-State-Museum";
import PlacetoVisitUrbanBeaches from "./Pages/SubPages/VisitPages/Place-to-Visit-Urban-Beaches";
import RegionalItalianDelights from "./Pages/SubPages/VisitPages/RegionalItalianDelights";
import Resortsandvillas from "./Pages/SubPages/VisitPages/Resortsandvillas";
import RichMalaysianNoodles from "./Pages/SubPages/VisitPages/RichMalaysianNoodles";
import RichNorthIndianCurries from "./Pages/SubPages/VisitPages/RichNorthIndianCurries";
import SavoryJapaneseRamen from "./Pages/SubPages/VisitPages/SavoryJapaneseRamen";
import Servicedapartments from "./Pages/SubPages/VisitPages/Servicedapartments";
import ShoppingLocalFindsDiscoverLocalTreasures from "./Pages/SubPages/VisitPages/Shopping-Local-Finds-Discover-Local-Treasures";
import ShoppingLocalFindsSavorEdibleSouvenirs from "./Pages/SubPages/VisitPages/Shopping-Local-Finds-Savor-Edible-Souvenirs";
import ShoppingTheModernMarketplaceExplore from "./Pages/SubPages/VisitPages/Shopping-The-Modern-Marketplace-Explore";

// ###############NEW FILES IN FUN CHENNAI########################################

import BeachesInChennai from "./Pages/SubPages/VisitPages/FunChennai/Beaches";
import BowlingAlleysInChennai from "./Pages/SubPages/VisitPages/FunChennai/BowlingAlleysInChennai";
import GamingArcadesInChennai from "./Pages/SubPages/VisitPages/FunChennai/GamingArcadesInChennai";
import GoKarting from "./Pages/SubPages/VisitPages/FunChennai/GoKarting";
import HorrorHousesInChennai from "./Pages/SubPages/VisitPages/FunChennai/HorrorHousesInChennai";
import MultiplexesInChennai from "./Pages/SubPages/VisitPages/FunChennai/MultiplexesInChennai";
import NatureWalk from "./Pages/SubPages/VisitPages/FunChennai/NatureWalk";
import TrampolineInChennai from "./Pages/SubPages/VisitPages/FunChennai/TrampolineInChennai";
import TurfCourts from "./Pages/SubPages/VisitPages/FunChennai/TurfCourts";
import Zipline from "./Pages/SubPages/VisitPages/FunChennai/Zipline";

import ShoppingTradition from "./Pages/SubPages/VisitPages/Shopping-Tradition-Explore-Artisan-Hubs";
import ShoppingTraditionLocate from "./Pages/SubPages/VisitPages/Shopping-Tradition-Locate-Classic-Textiles";
import SouthIndianRestaurantsinChennai from "./Pages/SubPages/VisitPages/South-Indian-Restaurants-in-Chennai";
import SpicySriLankanCurries from "./Pages/SubPages/VisitPages/SpicySriLankanCurries";
import SriLankanCuisineinChennai from "./Pages/SubPages/VisitPages/Sri-Lankan-Cuisine-in-Chennai";
import SriLankanHoppers from "./Pages/SubPages/VisitPages/SriLankanHoppers";
import TandooriDelights from "./Pages/SubPages/VisitPages/TandooriDelights";
import TasteofThailandinChennai from "./Pages/SubPages/VisitPages/Taste-of-Thailand-in-Chennai - Copy";
import ThingstodoAdventurePlaces from "./Pages/SubPages/VisitPages/Things-to-do-Adventure-Places";
import ThingstodoBeachSideFun from "./Pages/SubPages/VisitPages/Things-to-do-Beachside";
import ThingstoBowlingAlleys from "./Pages/SubPages/VisitPages/Things-to-do-Bowling-Alleys";
import ThingstodoBungeeJumping from "./Pages/SubPages/VisitPages/Things-to-do-Bungee-Jumping";
import ThingstoFamilyEntertainmentCenters from "./Pages/SubPages/VisitPages/Things-to-do-Family-Entertainment-Centers";
import ThingstodoGamingArcade from "./Pages/SubPages/VisitPages/Things-to-do-Gaming-Arcades";
import ThingstodoGokart from "./Pages/SubPages/VisitPages/Things-to-do-Gokart";
import ThingstodoHorrorHouse from "./Pages/SubPages/VisitPages/Things-to-do-HorrorHouse";
import ThingstodoMultiplexes from "./Pages/SubPages/VisitPages/Things-to-do-Multiplexes";
import ThingstodoNatureWalk from "./Pages/SubPages/VisitPages/Things-to-do-Naturewalk";
import ThingstodoTrampolineParks from "./Pages/SubPages/VisitPages/Things-to-do-Trampoline-Parks";
import ThingstodoTurfSports from "./Pages/SubPages/VisitPages/Things-to-do-TurfSports";
import ThingstodoZiplines from "./Pages/SubPages/VisitPages/Things-to-do-Ziplines";
import TraditionalSouthIndianMealsThali from "./Pages/SubPages/VisitPages/TraditionalSouthIndianMealsThali";
import VibrantThaiStreetFood from "./Pages/SubPages/VisitPages/VibrantThaiStreetFood";
import ZestyMexicanTacos from "./Pages/SubPages/VisitPages/ZestyMexicanTacos";

import EductechAndSkill from "./Pages/SubPages/InvestPages/EdutechandSkill";
import FintechandFinancial from "./Pages/SubPages/InvestPages/FintechandFinancial";
import HealthTechMediTech from "./Pages/SubPages/InvestPages/HealthTechMediTech";
import ITITeSSaaS from "./Pages/SubPages/InvestPages/IT-ITeS-SaaS";
import LogitechWareHousePorts from "./Pages/SubPages/InvestPages/LogitechWareHousePorts";
import MediaEntertainment from "./Pages/SubPages/InvestPages/MediaEntertaiment";
import RenewableEnergyChennai from "./Pages/SubPages/InvestPages/Renewableenergy";
import WomenSafty from "./Pages/SubPages/LivePages/WomenSafty";
import NorthChennai from "./Pages/SubPages/Utilities/NorthChennai";
import SouthChennai from "./Pages/SubPages/Utilities/SouthChennai";
import WestChennai from "./Pages/SubPages/Utilities/WestChennai";
import BurmeseCusine from "./Pages/SubPages/VisitPages/Burmese-Cusine";
import MexicanCusine from "./Pages/SubPages/VisitPages/MexicanCusine";
import Thankyou from "./Pages/Thankyou";
import ThankyouForContest from "./Pages/Activities/ThanksPage";

import About from "./Pages/About";
import Contact from "./Pages/contact";
import Faq from "./Pages/Faq";
import NewsletterForm from "./Components/NewsletterNew";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import RefundPolicy from "./Pages/RefundPolicy";
import TermsAndConditions from "./Pages/termsAndConditions";

import CarRally from "./Pages/CarRally";
import CarRallyForm from "./Pages/CarRallyForm";
import TicketCheckout from "./Pages/CarryFormCheckout";
import CarThankyou from "./Pages/CarThankyou";
import QuizThankyou from "./Pages/Activities/ChennaiQuiz/QuizThankyou";

import EventFunction from "./Pages/EventFunction";
import KiteFestivalDay3 from "./Pages/KiteFestivalDay3";
import KiteFestivalDay4 from "./Pages/KiteFestivalDay4";
import NammaStories from "./Pages/NammaStories";
import ContentWriters from "./Pages/Activities/ContentWriters/ContentWriters";

import NewsLetter from "./Pages/NewsLetter";
import PulicatLake from "./Pages/SubPages/LivePages/PulicatLake";
import Yealgiri from "./Pages/SubPages/LivePages/Yelagiri";
import Surfing from "./Pages/SubPages/VisitPages/FunChennai/Surfing";
import JapaneseCuisineinChennai from "./Pages/SubPages/VisitPages/Japanese-Cuisine-in-Chennai";
import KoreanCuisineinChennai from "./Pages/SubPages/VisitPages/Korean-Cuisine-in-Chennai";

import BlogDetails from "../src/Pages/Blogs/BlogDetails";
import BlogList from "./../src/Pages/Blogs/BlogList";
import AllArticleList from "./../src/Pages/Articles/articles";

import ArticleListPageTest from "./Pages/testAritlce/pages/ArticleListPage";

import ArticleDetailPage from "./Pages/testAritlce/pages/ArticleDetails";
import MenifestoInfo from "./Pages/Manifesto/menifesto";
import Download from "./Pages/Manifesto/download";

import ManifestoPageInfoPAge from "./Pages/Manifesto/menifetoInfo";
import ManifestoTest from "./Pages/Manifesto/menifesto-test";

import ManifestoView from "./Pages/Manifesto/ManifestoViewExcel";
import ChennaiReport from "./Pages/Manifesto/ChennaiReport";

import ScrollToHashElement from "./Components/ScrollToHashElement";

import Chidambaram from "./Pages/SubPages/LivePages/Chidambaram";
import Kalpakkam from "./Pages/SubPages/LivePages/Kalpakkam";
import Thiruthani from "./Pages/SubPages/LivePages/Thiruthani";
import Tiruvannamalai from "./Pages/SubPages/LivePages/Tiruvannamalai";
import VedanthangalBirdSantuary from "./Pages/SubPages/LivePages/Vedanthangal-bird-santaury";
import SuperChennaiEvents from "./Pages/SuperChennaiEvents";

import IconofthemonthAugust from "./Pages/Icon-of-the-month-august";
import Iconsofthemonth from "./Pages/iconsofthemonth";
import ReimagineChennai from "./Pages/ReimagineChennai";
import IconofthemonthSeptember from "./Pages/Icon-of-the-month-september";
import IconofthemonthSeptember1 from "./Pages/Icon-of-the-month-september1";
import Iconofthemonth from "./Pages/Icon-of-the-month-july";
import IconofthemonthOct from "./Pages/Icon-of-the-month-oct";
import IconofthemonthDec from "./Pages/Icon-of-the-month-dec";
import IconofthemonthNov from "./Pages/Icon-of-the-month-nov";
import IconofthemonthFebAruna from "./Pages/Icon-of-the-month-feb-26";
import Iconofthemontjahabar from "./Pages/Icon-of-the-month-jan-26";

import IconofthemonthBharathwajRanga from "./Pages/icon-of-the-month-bharathwajrangan";
import IconofthemonthPadmaSubrahmanyam from "./Pages/IconofthemonthPadmaSubrahmanyam";

import Neighbourhoods from "./Pages/Neighbourhoods/neighbourhoods";
import PrideofChennai from "./Pages/PrideofChennai";
import PropertiesPage from "./Pages/Properties/PropertiesPage";
import PropertyDetailPage from "./Pages/Properties/PropertyDetailPage";
import ChennaiApp from "./Pages/Chennai-app";
import EventsDetailsOld from "./Pages/EventsDetails";

// ############# DYNAMIC PAGES ##################
import { PrivateRoute, PublicRoute } from "./Components/PrivateRoute";

import RestaurantsPage from "./Pages/Visits/Pages/Restaurants/RestaurantsPage";
import TestPage from "./Pages/Visits/Pages/Restaurants//testPage";
import SuperchennaiContests from "./Pages/SuperchennaiContest/ContestPage";
import SuperchennaiContestDetails from "./Pages/SuperchennaiContest/ContestDetailsPage";
import IconOfMonthList from "./Pages/IconOfTheMonth/IconOfTheMonth";
import IconOfMonthDetails from "./Pages/IconOfTheMonth/IconOfMonthDetailPage";
import NeighbourhoodDetail from "./Pages/Neighbourhoods/neighbourhoodsDetailPage";
import MargazhiMomentsContest from "./Pages/Activities/MargazhiMonth/MargazhiMomentsContest";
import MargazhiPageCalendar from "./Pages/Activities/MargazhiMonth/MargazhiPage";
import HotshotChennaiContest from "./Pages/Activities/HotshotChennai/HotshotChennaiContest";
import Conclave from "./Pages/Activities/Conclave/conclave";
import DevConclave from "./Pages/Activities/Conclave/devCon";
import ArrattaiWithArangam from "./Pages/Activities/ArattaiWith/arattaiPage";
import ArattaiExcelView from "./Pages/Activities/ArattaiWith/ArattaiExcelView";

import ArattaiWithJahabar from "./Pages/Activities/ArrattaiWithjahabar/araatai-jahabar";
import ArattaiJahabarExcelView from "./Pages/Activities/ArrattaiWithjahabar/araatai-jahabar-excel";

import ArattaiWithVivekKarunakaran from "./Pages/Activities/ArrattaiWithVivekKarunakaran/arattai-karunakaran";
import ArattaiWithGskVelu from "./Pages/Activities/ArrattaiWithGskVelu/arattai-WithGskVelu";
import ArattaiGskVeluExcelView from "./Pages/Activities/ArrattaiWithGskVelu/ArattaiGSKExcelView";

import ArattaiWithKishenDas from "./Pages/Activities/ArrataiWithKishen/arattai-kishandas";
import ArattaiWithSriram from "./Pages/Activities/ArattaiWithSriram/ArattaiWithSriram";
import KiteFestivalPage from "./Pages/Activities/KiteFestivalPage";

import ChennaiStory from "./Pages/Activities/letsTalkSection/ChennaiStory";

import NotFound from "../src/NotFound";
import ImagePopup from "./Components/ImagePopup";
import LanguageSwitcher from "./Components/LanguageDropdown/LanguageSwitcher";
import { useLocation } from "react-router-dom";

import Register from "./Pages/Activities/QuizGame/Pages/Register";
import AuthRegister from "./Pages/Auth/Register";
import TriviaMainPage from "./Pages/Activities/QuizGame/Pages/TriviaMainPage";
// import TriviaMainPage2026 from "./Pages/Activities/QuizGame/Pages/TriviaMainPage2026";
import AuthLogin from "./Pages/Auth/LoginWithOtp";
// import AuthLogin2026 from "./Pages/Auth/LoginWithOtp2026";
import Questions from "./Pages/Activities/QuizGame/Pages/Questions";
import UsersResultsPage from "./Pages/Activities/QuizGame/Pages/UsersResultsPage";
// import ForgotPassword from "./Pages/Activities/QuizGame/Pages/ForgotPassword";
import ResetPassword from "./Pages/Activities/QuizGame/Pages/ResetPassword";
import AdminView from "./Pages/Activities/QuizGame/Pages/AdminView";
import LoginWithOtp from "./Pages/Activities/QuizGame/Pages/LoginWithOtp";
import VerifyOtp from "./Pages/Activities/QuizGame/Pages/VerifyOtp";
import UserDashboard from "./Pages/Dashboard/UserDashboard";

import LoginUser from "./Pages/login/login";
import VerifyOTPPms from "./Pages/login/VerifyOTP";
import ExploreDiscovery from "./Pages/Explore/ExploreDiscovery";
import IconofthemonthMarchKamakotti from "./Pages/Icon-of-the-month-march-26";
import ArattaiWithKamakotti from "./Pages/Activities/ArrattaiWithKamakotti/araatai-kamakotti";
import ArattaikamakotiExcelView from "./Pages/Activities/ArrattaiWithKamakotti/araatai-kamakoti-excel";
import ArattaiKarunakaranExcelView from "./Pages/Activities/ArrattaiWithVivekKarunakaran/ArattaiKarunakaranExcelView";
import ArattaiSoumyaSwaminathanExcelView from "./Pages/Activities/ArrattaiWithSoumyaSwaminathan/ArattaiSoumyaSwaminathanExcelView";
import ArattaiWithSoumyaSwaminathan from "./Pages/Activities/ArrattaiWithSoumyaSwaminathan/arattai-soumya-swaminathan";
import IconofthemonthAprilSowmiyaSwaminathan from "./Pages/Icon-of-the-month-april-26";
import CricketLivePage from "./Pages/Activities/cricketLive";
import CricketScrore from "./Components/CricketScrore";
import CricketDetails from "./Components/CricketDetails";
import TestHomePage from "./Pages/TestHomePage";
import CricketsList from "./Pages/Crickets/CricketsList";
import GenzVideo from "./Pages/GenzVideo";
import GenzVideoContent from "./Pages/Activities/ContentWriters/GenzVideo";

import MazzaMainPage from "./Pages/Activities/MazzaQuiz/Pages/MazzaMainPage";
import MazzaQuestions from "./Pages/Activities/MazzaQuiz/Pages/MazzaQuestions";
import MazzaRegister from "./Pages/Activities/MazzaQuiz/Pages/MazzaRegister";
import MazzaLogin from "./Pages/Activities/MazzaQuiz/Pages/MazzaLogin";
import QuestionManagement from "./Pages/Activities/MazzaQuiz/Pages/AdminPage";
import SummerClipsPhtography from "./Pages/Activities/SummerClipsPhtography/SummerClipsPhtography";
import SummerDashboardView from "./Pages/Activities/Summerfest/registerData";
import PowerCutPage from "./Pages/Activities/PowerCutPage";
import ArattaiWithSamhithaMoturi from "./Pages/Activities/ArrattaiWithVivekSamhithaMoturi/arattai-samhithamoturi";

import ArattaiSahithaExcell from "./Pages/Activities/ArrattaiWithVivekSamhithaMoturi/exel-samihitha";
import ArattaiWithBharathyBhaskar from "./Pages/Activities/ArattaiWithBharathiBaskar/arattaiwithBharathibaskar";
import ArattaiBharathiExcelView from "./Pages/Activities/ArattaiWithBharathiBaskar/ArattaiBharathiExcelView";
import IconofthemonthBharathyBhaskar from "./Pages/icon-of-the-month-bharathy-baskar";
import SriramExcelEntry from "./Pages/Activities/ArattaiWithSriram/ArattaiSriramExcell";
import SingAloneMtero from "./Pages/Activities/SingAloneMetro/SingAloneMtero";
import SingAlongMetroExcel from "./Pages/Activities/SingAloneMetro/SingAlongMetroExcel";
import SingAlongMetroSuccess from "./Pages/Activities/SingAloneMetro/SingAloneMtero-thankyou";

import IconofthemonthVSriram from "./Pages/icon-of-the-month-v-sairam";

import LetsTalkPage from "./Pages/Activities/LetsTalk/LetsTalk";
import LetsTalkCardsDetail from "./Pages/Activities/LetsTalk/Components/LetsTalkCardsDetail";

import ChennailetsTalkDashboard from "./Pages/Dashboard/letsTalkDashboard";
import ArattaiWithArunJain from "./Pages/Activities/ArattaiJainRam/ArattaiWithArunJain";
import ArattaiArunJainExcell from "./Pages/Activities/ArattaiJainRam/ArattaiArunJainExcell";
import WhatsUpChennaiDetailPage from "./Pages/WhatupChennai/whatupChennaiDetail";
import GoluContestMain from "./Pages/Activities/GoluContest/GoluContestMainpage";
import GoluIndexPage from "./Pages/Activities/GoluContest/GolupageIndex";
import GoluUsersList from "./Pages/Activities/GoluContest/GoluParticipantsList";
import IconofthemonthArunJain from "./Pages/icon-of-the-month-arunjain";
import ArattaiWithBaradwajRangan from "./Pages/Activities/ArattaiWithBaradwajRangan/ArattaiWithBaradwajRangan";
import ArattaiBaradwajRanganExcell from "./Pages/Activities/ArattaiWithBaradwajRangan/ArattaiBaradwajRanganExcell";

import ArattaiKarthiKumar from "./Pages/Activities/ArattaiWithkrathikKumar/ArattaiKarthiKumar";
import ArattaiKarthiKumarExcell from "./Pages/Activities/ArattaiWithkrathikKumar/ArattaiKarthiKumarExcell";
import ArattaiWithPadmaSubramanyam from "./Pages/Activities/ArattaiWithPadmaSubramanyam/ArattaiWithPadmaSubramanyam";
import ArattaiPadmaSubrahmanyamExcell from "./Pages/Activities/ArattaiWithPadmaSubramanyam/ArattaiPadmaSubrahmanyamExcell";
import CarTreasureHunt2026 from "./Pages/Activities/CarTreasureHunt2026/CarTreasureHunt2026";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [animate, setAnimate] = useState(false);
  const menuItems = [
    { label: "About Us", href: "/about-us" },
    { label: "Blog", href: "/blog" },
    { label: "Career", href: "/career" },
    { label: "Events", href: "/visit/events-in-chennai" },
    { label: "Social Chennai", href: "/social-chennai" },
    { label: "FAQ", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Sustainability", href: "/sustainability" },
  ];
  const [query, setQuery] = useState("");
  const [menuBar, setMenuBar] = useState(false);
  const [menuBar1, setMenuBar1] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const suggestionsData = [
    { title: "Trending Chennai", searchText: "trending" },
    { title: "Fun in Chennai", searchText: "fun chennai" },
    { title: "Startup Ecosystem", searchText: "startup chennai" },
    { title: "IT Sector Growth", searchText: "it sector" },
    { title: "Food Trails", searchText: "diverse delights" },
    { title: "Chettinad Cuisine", searchText: "chettinad" },
    { title: "Italian Food", searchText: "italian" },
    { title: "Chinese Cuisine", searchText: "chinese" },
    { title: "North Indian Dishes", searchText: "north indian" },
    { title: "Continental Flavors", searchText: "continental" },
    { title: "Burmese Cuisine", searchText: "burmese" },
    { title: "Malaysian Food", searchText: "malaysian" },
    { title: "South Indian Veg", searchText: "south indian" },
    { title: "Mexican Dishes", searchText: "mexican" },
    { title: "Chennai Investments", searchText: "investments" },
    { title: "Real Estate", searchText: "real estate" },
    { title: "OMR - IT Corridor", searchText: "omr" },
    { title: "Adyar Properties", searchText: "adyar" },
    { title: "Maraimalai Nagar", searchText: "maraimalai" },
    { title: "Utilities", searchText: "utilities" },
    { title: "Banks & Pharmacies", searchText: "banks" },
    { title: "ChillOut Zone", searchText: "chillout" },
    { title: "Beaches in Chennai", searchText: "beaches" },
    { title: "Shopping Malls", searchText: "malls" },
    { title: "Restobars", searchText: "restobars" },
    { title: "Events Calendar", searchText: "events" },
    { title: "Music Shows", searchText: "concerts" },
    { title: "Volunteer in Chennai", searchText: "volunteer" },
    { title: "Public Art Projects", searchText: "design" },
    { title: "Explore More", searchText: "explore" },
    { title: "Social Chennai", searchText: "social chennai" },
    { title: "Humans of Chennai", searchText: "humans" },
    { title: "Food Culture", searchText: "culinary" },
    { title: "Nightlife in Chennai", searchText: "nightlife" },
    { title: "Local Events", searchText: "festivals" },
    { title: "Cultural Events", searchText: "culture" },
    { title: "Innovation in Chennai", searchText: "innovation" },
    { title: "Retire in Chennai", searchText: "retire" },
    { title: "Franchise in Chennai", searchText: "franchise" },
    { title: "Renewable Energy", searchText: "energy" },
    { title: "Youth Mentorship", searchText: "mentorship" },
    { title: "Technology in Chennai", searchText: "technology" },
  ];

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    const filtered = suggestionsData.filter(
      (item) =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.searchText.toLowerCase().includes(value.toLowerCase()),
    );
    setSuggestions(value ? filtered : []);
  };

  const handleSuggestionClick = (title) => {
    setQuery(title);
    setSuggestions([]);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setAnimate(true), 10);
    } else {
      setAnimate(false);
    }
  }, [isOpen]);

  const popupFunction = () => {
    setIsOpen(true);
  };
  useEffect(() => {
    if (menuBar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuBar]);
  useEffect(() => {
    if (menuBar1) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuBar1]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      setLoading(true);
      setTimeout(() => {
        navigate(`/results?search=${encodeURIComponent(query)}`);
        setLoading(false);
      }, 500);
    }
  };

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const containers = document.querySelectorAll(".container");

      containers.forEach((container) => {
        if (
          container.querySelector(".detailapiSec") &&
          !container.classList.contains("conatinerDetailsSection")
        ) {
          container.classList.add("conatinerDetailsSection");
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  const [footerReached, setFooterReached] = useState(false);
  const stickyRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector("footer");
      const sticky = stickyRef.current;

      if (!footer || !sticky) return;

      const footerTop = footer.getBoundingClientRect().top;
      const stickyHeight = sticky.offsetHeight;

      const shouldHideSticky = footerTop < stickyHeight + 300;

      setFooterReached(shouldHideSticky);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasShownPopup = sessionStorage.getItem("popup-shown");

    if (!hasShownPopup) {
      console.log();
      setShowPopup(true);
      sessionStorage.setItem("popup-shown", "true");
    }
  }, []);

  // const handleClosePopup = () => {
  //   setShowPopup(false);
  // };

  //   useEffect(() => {
  //   const alreadyClosed = localStorage.getItem("popup-closed");

  //   if (!alreadyClosed) {
  //     setShowPopup(true);
  //   }
  // }, []);

  // const handleClosePopup = () => {
  //   setShowPopup(false);
  //   localStorage.setItem("popup-closed", "true"); // Save permanently
  // };

  const location = useLocation(); // ✔ Correct place
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const alreadyShown = localStorage.getItem("popupShown");

    if (location.pathname === "/") {
      setShowPopup(true); // home page always show
    } else if (!alreadyShown) {
      setShowPopup(true); // show once on other pages
      localStorage.setItem("popupShown", "true");
    }
  }, [location.pathname]);

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const hideOnBlog =
    location.pathname === "/blog" || location.pathname.startsWith("/blog/");

  const hideOnMargazhiPage =
    // location.pathname === "/arattai-with-jahabar-sadique/chai-kings-founder";
    // const hideOnBlog = location.pathname === "/contest/blog/:slug";

    location.pathname === "/arattai-with-jahabar-sadique/chai-kings-founder";

  const hideOncovlaves = location.pathname === "/chennai-conclave";
  const pathname = window.location.pathname;

  const hideOnJahabarPage =
    location.pathname === "/arattai-with-jahabar-sadique/chai-kings-founder/";

  const hideNewsletter = location.pathname === "/chennai-conclave";

  const isHomePage = location.pathname === "/";

  return (
    <>
      <ScrollToHashElement />
      <HeaderWithMegaMenu setMenuBar={setMenuBar} setMenuBar1={setMenuBar1} />

      {/* {showPopup && !hideOnMargazhiPage && !hideOnBlog && !hideOncovlaves && ( */}

      {isHomePage && showPopup && (
        <ImagePopup
          // imageUrl="/images/letstalkpopup.png"
          imageUrl="/images/chennaiquiz-popup.png"
          onClose={() => setShowPopup(false)}
        />
      )}

      {/* )} */}

      {pathname !== "/manifesto-admin-all-doc-secure-datas" &&
        pathname !==
          "/arattai-with-jahabar-sadique/chai-kings-founder-admin-all-entry" && (
          <div
            ref={stickyRef}
            className={`stickyIconsContainer ${
              footerReached ? "footerreached" : ""
            }`}
          >
            <a
              className="linkedin-sc"
              target="_blank"
              href="https://www.linkedin.com/company/super-chennai"
            >
              <img src="/images/Indeed.png" alt="Linkedin" />
            </a>
            <a
              className="instargam-sc"
              target="_blank"
              href="https://www.instagram.com/super_chennai_/"
            >
              <img src="/images/insta.png" alt="Instagram" />
            </a>
            <a
              className="facebook-sc"
              target="_blank"
              href="https://www.facebook.com/share/1Hsb1ypGGE/"
            >
              <img src="/images/fb.png" alt="Facebook" />
            </a>
            <a
              className="youtube-sc"
              target="_blank"
              href="https://www.youtube.com/@Super_Chennai"
            >
              <img src="/images/youtube.png" alt="Youtube" />
            </a>
            <a
              className="threads-sc"
              target="_blank"
              href="https://x.com/Super_Chennai_	"
            >
              <img src="/images/threads.png" alt="Twitter" />
            </a>
            <a
              className="threads-sc"
              target="_blank"
              rel="noopener noreferrer"
              href="https://whatsapp.com/channel/0029VbCOJEh7IUYLBQuIyE2O"
            >
              <img
                src="/images/wp-channel.svg"
                alt="wp"
                className="w-10 h-10 object-contain"
              />
            </a>
          </div>
        )}

      {/* {!hideOnMargazhiPage && !hideOnJahabarPage && (
        <div
          id="menifeto-tab"
          ref={stickyRef}
          className={`super-chennai-contest pointcastSticky nammaStorieslink hotshots-event-contest manifesto${
            footerReached ? "footerreached" : ""
          }`}
        >
          <a href="/arattai-with-vivek-karunakaran/chennai-fashion-designer/">
            <img src="/images/tap-button-arattai.svg" alt="arattai" />
          </a>
        </div>
      )} */}

      {/* {!hideOnMargazhiPage && (
        <div
          id="hotshots-event-tab"
          ref={stickyRef}
          className={`super-chennai-contest pointcastSticky nammaStorieslink hotshots-event-contest${
            footerReached ? "footerreached" : ""
          }`}
        >
          <a href="/day-to-deliver-quiz">
            <img
              src="/images/quiz-button.svg"
              alt="artificial intelligence challenge"
            />
          </a>
        </div>
      )} */}

      {/* ANIMATE VERSION  */}
      {!hideOnMargazhiPage && (
        <div
          id="hotshots-event-tab"
          ref={stickyRef}
          className={`super-chennai-contest pointcastSticky nammaStorieslink hotshots-event-contest${
            footerReached ? "footerreached" : ""
          } bubble-master`}
        >
          <a href="https://letstalkchennai.com/">
            <img
              src="/images/letstalkhomeicon.png"
              alt=""
              // className="bubble-glow" // 🔥 UPGRADED CLASS
            />
          </a>

          {/* <a href="/arattai-with-vivek-karunakaran/chennai-fashion-designer/">
            <img src="/images/tap-button-arattai.svg" alt="arattai" />
          </a> */}
        </div>
      )}

      {/* <div
          ref={stickyRef}
          className={`icon-of-the-month pointcastSticky carRallylink ${
            footerReached ? "footerreached" : ""
          }`}
        >
          <a href="/icon-of-the-oct-month-2025">
            <img src="/images/icon-of-the-month.png" alt="Star of the month" />
          </a>
        </div> */}

      <div
        ref={stickyRef}
        id="mainfirst"
        className={`pointcastSticky ${footerReached ? "footerreached" : ""}`}
      >
        <a target="_blank" href="https://pointcast.com/demo/SuperChennai">
          <img src="/images/pointcast-icon.svg" alt="explore chennai" />
        </a>
      </div>

      <Routes>
        {/* ######### DYNAMIC PAGES ROUTES  ############################################ */}

        <Route
          path="/letsTalkDashboard"
          element={<ChennailetsTalkDashboard />}
        />

        <Route
          path="//arattai-with-arun-jain/tech-visionary"
          element={<ArattaiWithArunJain />}
        />
        <Route
          path="/arattai-with-karthik-kumar/actor-comedian"
          element={<ArattaiKarthiKumar />}
        />

        <Route
          path="/arattai-with-karthik-kumar/actor-comedian"
          element={<ArattaiKarthiKumar />}
        />

        <Route
          path="/arattai-with-karthik-kumar/actor-comedian/list/sheet/live"
          element={<ArattaiKarthiKumarExcell />}
        />

        <Route
          path="/arattai-with-dr-padma-subrahmanyam/bharatanatyam-dancer"
          element={<ArattaiWithPadmaSubramanyam />}
        />

        <Route
          path="/arattai-with-dr-padma-subrahmanyam/bharatanatyam-dancer/list/sheet/live"
          element={<ArattaiPadmaSubrahmanyamExcell />}
        />

        <Route
          path="/arattai-with-baradwaj-rangan-film-critic"
          element={<ArattaiWithBaradwajRangan />}
        />

        <Route
          path="/arattai-with-baradwaj-rangan-film-critic/entry/list"
          element={<ArattaiBaradwajRanganExcell />}
        />

        <Route
          path="/icon-of-the-july-month-2026"
          element={<IconofthemonthBharathwajRanga />}
        />

        <Route
          path="/icon-of-the-august-month-2026"
          element={<IconofthemonthPadmaSubrahmanyam />}
        />

        <Route
          path="/ArattaiArunJainExcell"
          element={<ArattaiArunJainExcell />}
        />

        <Route path="/contest/navaratri-golu" element={<GoluContestMain />} />

        <Route path="/golupage" element={<GoluIndexPage />} />
        <Route
          path="/api/v1/register/participants/dmxiTr6puQ4eRgDCOScPaJ/node-id=0-1&t=I6L1vNZGDHYERUIQHXY-0"
          element={<GoluUsersList />}
        />

        <Route
          path="/whats-up-chennai/:slug"
          element={<WhatsUpChennaiDetailPage />}
        />

        <Route
          path="/contest/madras-day-2026-midnight-metro-ride"
          element={<SingAloneMtero />}
        />
        <Route
          path="/sing-longMetroExcel/v1/data/superchennai"
          element={<SingAlongMetroExcel />}
        />
        <Route
          path="/contest/madras-day-2026-midnight-metro-ride/thank-you"
          element={<SingAlongMetroSuccess />}
        />
        <Route path="ipl-2026-match-updates" element={<CricketsList />} />
        <Route path="content-writers" element={<ContentWriters />} />
        <Route path="superchennai-restaurants" element={<RestaurantsPage />} />
        <Route path="test" element={<TestPage />} />
        <Route path="/chennai-events" element={<EventsPage />} />
        <Route path="/events-in-chennai/:slug" element={<EventDetailPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/properties/:slug" element={<PropertyDetailPage />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/ArticleList" element={<AllArticleList />} />
        <Route path="/voice-of-chennai" element={<ArticleListPageTest />} />
        {/* <Route
              path="/ArticleDetailPage"
              element={<ArticleDetailPage />}
            /> */}
        <Route path="/:slug" element={<ArticleDetailPage />} />
        <Route path="/menifestoInfo" element={<MenifestoInfo />} />
        <Route path="/download-manifesto-pdf" element={<Download />} />
        <Route path="/Manifesto-info" element={<ManifestoPageInfoPAge />} />
        <Route path="/ManifestoTest" element={<ManifestoTest />} />
        <Route
          path="/manifesto-admin-all-doc-secure-datas"
          element={<ManifestoView />}
        />
        <Route
          path="/chennai-infrastructure-intelligence-report"
          element={<ChennaiReport />}
        />
        <Route path="/chennai-contests" element={<SuperchennaiContests />} />
        <Route
          path="/chennai-contests/:slug"
          element={<SuperchennaiContestDetails />}
        />
        <Route
          path="/chennai-icon-of-the-month-details/:slug"
          element={<IconOfMonthDetails />}
        />
        <Route
          path="/chennai-icon-of-the-month"
          element={<IconOfMonthList />}
        />
        <Route path="/QuestionManagement" element={<QuestionManagement />} />
        <Route
          path="/day-to-deliver-quiz/login"
          element={
            <PublicRoute>
              <AuthLogin setIsLoggedIn={setIsLoggedIn} />
            </PublicRoute>
          }
        />
        <Route
          path="/day-to-deliver-quiz"
          element={
            <PublicRoute>
              <TriviaMainPage setIsLoggedIn={setIsLoggedIn} />
            </PublicRoute>
          }
        />
        {/* {######################/* MAZZA QUZ PAGE /  ############################## */}
        <Route
          path="/contest/majaa-quiz"
          element={
            <PublicRoute>
              <MazzaMainPage setIsLoggedIn={setIsLoggedIn} />
            </PublicRoute>
          }
        />
        <Route
          path="/majaa-quiz/login"
          element={
            <PublicRoute>
              <MazzaLogin setIsLoggedIn={setIsLoggedIn} />
            </PublicRoute>
          }
        />
        <Route
          path="majaa-quiz/register"
          element={
            <PublicRoute>
              <MazzaRegister />
            </PublicRoute>
          }
        />
        <Route
          path="/majaa-quiz/Questions"
          element={
            <PrivateRoute>
              <MazzaQuestions />
            </PrivateRoute>
          }
        />
        <Route
          path="/auth-register"
          element={
            <PublicRoute>
              <AuthRegister />
            </PublicRoute>
          }
        />
        <Route
          path="/verify-otp"
          element={
            <PublicRoute>
              <VerifyOtp />
            </PublicRoute>
          }
        />
        <Route
          path="/reset-password/:token"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />
        {/* Protected Routes */}
        <Route
          path="/questions"
          element={
            <PrivateRoute>
              <Questions />
            </PrivateRoute>
          }
        />
        {/* <Route
          path="/questions2026"
          element={
            <PrivateRoute>
              <Questions />
            </PrivateRoute>
          }
        /> */}
        <Route
          path="/UserDashboard"
          element={
            <PrivateRoute>
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/your-results"
          element={
            <PrivateRoute>
              <UsersResultsPage />
            </PrivateRoute>
          }
        />
        {/* <Route
          path="/admin-superchennai"
          element={
            <PublicRoute>
              <AdminView />
            </PublicRoute>
          }
        /> */}
        {/* PUBLICK ROTES  */}
        {/* LoginUser */}
        <Route path="LoginUser" element={<LoginUser />} />
        <Route path="verify-otp-pms" element={<VerifyOTPPms />} />
        <Route
          path="/contest/margazhi-month-photography-contest"
          element={<MargazhiMomentsContest />}
        />
        <Route
          path="margazhi-season-2025-chennai"
          element={<MargazhiPageCalendar />}
        />
        <Route
          path="/contest/hotshots-photography-contest"
          element={<HotshotChennaiContest />}
        />
        <Route
          path="/contest/chennai-summer-photography-contest"
          element={<SummerClipsPhtography />}
        />
        <Route
          path="/contest/12365425365277/admin/v1/data/sumerfest"
          element={<SummerDashboardView />}
        />
        <Route path="/chennai-conclave" element={<Conclave />} />
        <Route path="/devConclave" element={<DevConclave />} />
        <Route
          path="/arattai-with-aruna-sairam/carnatic-vocalist"
          element={<ArrattaiWithArangam />}
        />
        <Route
          path="/arattai-with-jahabar-sadique/chai-kings-founder"
          element={<ArattaiWithJahabar />}
        />
        <Route
          path="/arattai-with-kamakoti/iit-madras-director"
          element={<ArattaiWithKamakotti />}
        />
        <Route
          path="/arattai-with-vivek-karunakaran/chennai-fashion-designer"
          element={<ArattaiWithVivekKarunakaran />}
        />
        <Route
          path="/arattai-with-soumya-swaminathan/chief-scientist"
          element={<ArattaiWithSoumyaSwaminathan />}
        />
        <Route
          path="/arattai-with-soumya-swaminathan/chief-scientist/v1/adminlist"
          element={<ArattaiSoumyaSwaminathanExcelView />}
        />
        <Route path="/power/power_cut" element={<PowerCutPage />} />
        <Route
          path="/arattai-with-dr-gsk-velu/chennai-healthcare-entrepreneur"
          element={<ArattaiWithGskVelu />}
        />
        <Route
          path="/chennai-healthcare-entrepreneur/live-views-&*lkjghsgshshgshsgsgh&screkey"
          element={<ArattaiGskVeluExcelView />}
        />
        <Route
          path="/arattai-with-kamakoti/iit-madras-director-admin-entry-oiuyterwqasvcxzdsw/refdewsdfettwfsvvdg/8728272/lmnjhscbnmdt"
          element={<ArattaikamakotiExcelView />}
        />
        <Route
          path="/arattai-with-Karunakaran/fettwfsvvdg/8728272/lmnjhscbnmdt"
          element={<ArattaiKarunakaranExcelView />}
        />
        <Route
          path="/arattai-with-jahabar-sadique/chai-kings-founder-admin-all-entry"
          element={<ArattaiJahabarExcelView />}
        />
        <Route
          path="/arattai-with-aruna-sairam/carnatic-vocalist-live-update"
          element={<ArattaiExcelView />}
        />
        <Route
          path="/arattai-with-kishen-das/tamil-actor-podcaster"
          element={<ArattaiWithKishenDas />}
        />
        <Route
          path="/arattai-with-dr-samhitha-moturi/director-of-prashanth-hospitals"
          element={<ArattaiWithSamhithaMoturi />}
        />
        <Route
          path="/director-of-prashanth-hospitals/v1/details"
          element={<ArattaiSahithaExcell />}
        />
        <Route
          path="/arattai-with-bharathy-bhaskar/prominent-speaker"
          element={<ArattaiWithBharathyBhaskar />}
        />
        <Route
          path="/arattai-with-bharathy-bhaskar/prominent-speaker/v1/registers/entry"
          element={<ArattaiBharathiExcelView />}
        />
        <Route
          path="/arattai-with-v-sriram/heritage-historian"
          element={<ArattaiWithSriram />}
        />
        <Route
          path="/arattai-with-v-sriram/heritage-historian/admin/v2/entry/989454ewwew"
          element={<SriramExcelEntry />}
        />
        <Route
          path="/tamil-nadu-international-kite-festival-2026-mamallapuram-chennai"
          element={<KiteFestivalPage />}
        />
        <Route path="/ChennaiStory" element={<ChennaiStory />} />
        {/* conclave */}
        <Route path="/admin-superchennai" element={<AdminView />} />
        <Route path="/neighbourhood" element={<ChennaiNeighbourhood />} />
        <Route
          path="/neighbourhood/:locationId"
          element={<ChennaiNeighbourhoodDetail />}
        />
        <Route
          path="/neighbourhood/:locationId/:category"
          element={<NeighbourhoodCategory />}
        />
        <Route
          path="/neighbourhood/:locationId/:category/:subcategory"
          element={<NeighbourhoodCategory />}
        />
        <Route path="/letstalk" element={<LetsTalkPage />} />
        <Route path="/letstalkcardsdetail" element={<LetsTalkCardsDetail />} />
        {/* <Route
          path="/neighbourhood/:locationId/:category/:slug"
          element={<NeighbourhoodItemDetail />}
        /> */}
        <Route
          path="/neighbourhood/:locationId/:category/:subcategory/:slug"
          element={<NeighbourhoodItemDetail />}
        />
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
        {/* ######### DYNAMIC PAGES ROUTES  ############################################ */}
        {/*----Main-Pages---------*/}
        <Route path="/" element={<HomePage />} />
        <Route path="/testhome" element={<TestHomePage />} />
        <Route path="/results" element={<SearchResults />} />
        <Route
          path="/volunteer-in-chennai"
          element={<Volunteer popupFunction={popupFunction} />}
        />
        <Route path="/innovate-chennai" element={<Innovate />} />
        <Route path="/invest-in-chennai" element={<Invest />} />
        <Route path="/live-in-chennai" element={<Live />} />
        <Route path="/visit-chennai" element={<Visit />} />
        <Route path="/work-in-chennai" element={<Work />} />
        <Route path="/oldevenslist" element={<EventsHome />} />
        <Route path="/eventsold/:slug" element={<EventsDetailsOld />} />
        <Route path="/media-coverage" element={<NewsLetter />} />
        <Route path="/event-function" element={<EventFunction />} />
        <Route path="/namma-stories" element={<NammaStories />} />
        <Route path="/genzvideo" element={<GenzVideo />} />
        <Route
          path="/contest/gen-z-content-creators"
          element={<GenzVideoContent />}
        />
        <Route
          path="/reimagine-chennai-AI-art-challenge"
          element={<ReimagineChennai />}
        />
        <Route path="/superchennai-contest" element={<SuperChennaiEvents />} />
        <Route
          path="/icon-of-the-month-in-chennai"
          element={<Iconsofthemonth />}
        />
        <Route path="/car-treasure-hunt" element={<CarRally />} />

        <Route
          path="/contest/cartreasurehunt2026"
          element={<CarTreasureHunt2026 />}
        />

        <Route path="/carrallyform-hidedpage" element={<CarRallyForm />} />
        <Route path="/carrallyformcheckout" element={<TicketCheckout />} />
        <Route path="/kite-festival-day-3" element={<KiteFestivalDay3 />} />
        <Route path="/kite-festival-day-4" element={<KiteFestivalDay4 />} />
        <Route path="/technologynew" element={<Technologynewchennai />} />
        <Route path="/educationnew" element={<EducationNew />} />
        {/*####################### FUNCHENNAI ########################## */}
        <Route
          path="/visit/place-to-visit/beaches-in-chennai"
          element={<BeachesInChennai />}
        />
        <Route
          path="/visit/things-to-do/arcade-games-in-chennai"
          element={<GamingArcadesInChennai />}
        />
        <Route
          path="/visit/things-to-do/horror-house-in-chennai"
          element={<HorrorHousesInChennai />}
        />
        <Route
          path="/visit/things-to-do/multiplexes-in-chennai"
          element={<MultiplexesInChennai />}
        />
        <Route
          path="/visit/things-to-do/trampoline-parks-in-chennai"
          element={<TrampolineInChennai />}
        />
        <Route
          path="/visit/things-to-do/bowling-alleys-in-chennai"
          element={<BowlingAlleysInChennai />}
        />
        <Route path="/NatureWalk" element={<NatureWalk />} />
        <Route
          path="/visit/things-to-do/zipline-in-chennai"
          element={<Zipline />}
        />
        <Route
          path="/visit/things-to-do/turf-courts-in-chennai"
          element={<TurfCourts />}
        />
        <Route
          path="/visit/things-to-do/go-karting-in-chennai"
          element={<GoKarting />}
        />
        {/* DINESH ADDED  */}
        <Route path="/whychennai" element={<WhyChennai />} />
        <Route
          path="/invest/chennai-real-estate"
          element={<ChennaiRealEstate />}
        />
        <Route path="/deeptechairandd" element={<DeepTechAIRI />} />
        <Route path="/chennaiautomotiveev" element={<ChennaiAutoMotiveEv />} />
        <Route path="/burmesechennai" element={<BurmeseCusine />} />
        <Route path="/mexicancusine" element={<MexicanCusine />} />
        <Route path="/fintechandfinancial" element={<FintechandFinancial />} />
        <Route path="/healthtechmeditech" element={<HealthTechMediTech />} />
        <Route path="/eductechandskill" element={<EductechAndSkill />} />
        <Route
          path="/logitechwarehouseports"
          element={<LogitechWareHousePorts />}
        />
        <Route path="/mediaentertainment" element={<MediaEntertainment />} />
        <Route path="/renewableenergy" element={<RenewableEnergyChennai />} />
        <Route path="/IT-ITeS-SaaS" element={<ITITeSSaaS />} />
        {/* innovate pages start */}
        <Route
          path="/innovate/it-companies-in-chennai"
          element={<ItandSoftwareCompanies />}
        />
        <Route path="/innovate/smart-city-chennai" element={<SmartCity />} />
        <Route
          path="/innovate/blockchain-course-in-chennai"
          element={<BlockchaininChennai />}
        />
        <Route
          path="/innovate/3d-printing-in-chennai"
          element={<ThreeDPrintinginChennai />}
        />
        <Route
          path="/innovate/ai-companies-in-chennai"
          element={<AIinChennai />}
        />
        <Route
          path="/innovate/autotech-chennai"
          element={<AutoTechinChennai />}
        />
        {/* NEWLY ADDED  ANTONY */}
        <Route
          path="/innovate/health-tech-in-chennai"
          element={<HealthTechinChennai />}
        />
        <Route
          path="/innovate/autotech-chennai"
          element={<AutoTechinChennai />}
        />
        <Route
          path="/innovate/ev-vehicles-in-chennai"
          element={<EVMobilityinChennai />}
        />
        <Route
          path="/innovate/edutech-chennai"
          element={<EduTechinChennai />}
        />
        <Route
          path="/innovate/agri-tech-companies-in-chennai"
          element={<AgriTechinChennai />}
        />
        <Route
          path="/innovate/ar-vr-companies-in-chennai"
          element={<ARVRchennai />}
        />
        <Route
          path="/innovate/robotics-in-chennai"
          element={<RoboticsinChennai />}
        />
        {/* Work-Pages */}
        <Route
          path="/work/job-opportunities-in-chennai"
          element={<CareerGrowth />}
        />
        <Route
          path="/work/coworking-space-in-chennai"
          element={<CoworkingSpaces />}
        />
        <Route path="/networking" element={<Networking />} />
        <Route path="/work/pg-in-chennai" element={<PG />} />
        <Route path="/work/chennai-job-salary" element={<SalariesBenefits />} />
        <Route path="/work/unicorn-startups" element={<Unicorns />} />
        <Route path="/work/working-in-chennai" element={<WorkLifeBalance />} />
        <Route
          path="/work/business-registration-in-chennai"
          element={<EmploymentBusinessPermits />}
        />
        {/* Work-Pages */}
        {/* Live-Pages */}
        <Route path="/costofliving" element={<CostLivinginChennai />} />
        <Route
          path="/live/employment-in-chennai"
          element={<EmploymentinChennai />}
        />
        <Route
          path="/live/infrastructure-development-in-chennai"
          element={<FutureGrowthDevelopment />}
        />
        <Route
          path="/live/worship-in-chennai"
          element={<Culturereligiousattractions />}
        />
        <Route
          path="/live/educational-institutions-in-chennai"
          element={<EducationInstitutions />}
        />
        <Route path="/healthcare" element={<Healthcare />} />
        <Route path="/live/places-near-chennai" element={<Neighbourhood />} />
        <Route
          path="/live/quality-of-life-in-chennai"
          element={<QualityofLife />}
        />
        <Route path="/recreation" element={<Recreation />} />
        <Route
          path="/residencypropertyrentbuyinchennai"
          element={<ResidencyPropertyRentBuyinChennai />}
        />
        <Route
          path="/live/transportation-in-chennai"
          element={<Transportation />}
        />
        {/* SHYAM ADDEDD LIVE  */}
        {/* live pages */}
        <Route
          path="/live/residential-properties-in-chennai"
          element={<Residency />}
        />
        <Route path="/live/cost-of-living-in-chennai" element={<Living />} />
        <Route
          path="/transportation-chennai"
          element={<Transportationchennai />}
        />
        <Route path="/kanchipuram" element={<Kanchipuram />} />
        <Route path="/kalpakkam" element={<Kalpakkam />} />
        <Route path="/chidambaram" element={<Chidambaram />} />
        <Route path="/tiruvannamalai" element={<Tiruvannamalai />} />
        <Route path="/thiruthani" element={<Thiruthani />} />
        <Route path="/yelagiri" element={<Yealgiri />} />
        <Route
          path="/vedanthangal-bird-sanctuary"
          element={<VedanthangalBirdSantuary />}
        />
        <Route path="/pulicatelake" element={<PulicatLake />} />
        <Route path="/Vellore" element={<Vellore />} />
        <Route path="/Tirupati" element={<Tirupati />} />
        <Route path="/Pondicherry" element={<Pondicherry />} />
        <Route path="/Chengalpattu" element={<Chengalpattu />} />
        <Route path="/Sriperumbudur" element={<Sriperumbudur />} />
        <Route path="/WomenSafty" element={<WomenSafty />} />
        {/* Live-Pages */}
        {/* Invest-Pages */}
        <Route
          path="/invest/chennai-events"
          element={<InvestEventsChennai />}
        />
        <Route
          path="/invest/exhibitions-in-chennai"
          element={<InvestExhibitionsChennai />}
        />
        <Route
          path="/invest/law-firms-in-chennai"
          element={<InvestFormalitiesRegulationsChennai />}
        />
        <Route
          path="/invest/franchise-business-in-chennai"
          element={<InvestFranchiseChennai />}
        />
        <Route
          path="/invest/government-projects-in-chennai"
          element={<InvestGovernmentInitiativesChennai />}
        />
        <Route path="/invest/news-in-chennai" element={<InvestNewsChennai />} />
        <Route
          path="/investrealestatechennai"
          element={<InvestRealEstateChennai />}
        />
        <Route
          path="/invest/solar-companies-in-chennai"
          element={<InvestRenewableEnergyChennai />}
        />
        <Route
          path="/invest/retirement-in-chennai"
          element={<InvestRetirementChennai />}
        />
        <Route
          path="/invest/startup-companies-in-chennai"
          element={<InvestStartupsChennai />}
        />
        {/* Invest-Pages */}
        {/* Visit-Pages */}
        <Route
          path="/visit/hotel-accommodation-in-chennai"
          element={<Accomodation />}
        />
        <Route path="/food" element={<Food />} />
        <Route
          path="/visit/places-to-visit-in-chennai"
          element={<Placestovisit />}
        />
        <Route path="/visit/things-to-do-in-chennai" element={<Thingstodo />} />
        <Route path="/visit/chennai-itinerary" element={<Itinerary />} />
        <Route
          path="/visit/hidden-places-in-chennai"
          element={<Hiddengems />}
        />
        <Route path="/visit/shopping-areas-in-chennai" element={<Shopping />} />
        <Route path="/visit/travels-chennai" element={<Traveltips />} />
        <Route
          path="/visit/wellness-centres-in-chennai"
          element={<Wellness />}
        />
        <Route path="/visit/events-in-chennai" element={<Events />} />
        <Route path="/visit/conferences-in-chennai" element={<Conferences />} />
        {/* Shopping Pages */}
        <Route
          path="/visit-shopping-tradition-exploreartist"
          element={<ShoppingTradition />}
        />
        <Route
          path="/visit-shopping-tradition-locate-classic"
          element={<ShoppingTraditionLocate />}
        />
        <Route
          path="/visit-shopping-the-modern-marketplace-explore"
          element={<ShoppingTheModernMarketplaceExplore />}
        />
        <Route
          path="/visit-shopping-the-modernplace-welcoming-lifestyle"
          element={<ShoppingTheModernMarketplaceExplore />}
        />
        <Route
          path="/visit-shopping-local-finds-discover-local-treasures"
          element={<ShoppingLocalFindsDiscoverLocalTreasures />}
        />
        <Route
          path="/visit-shopping-local-finds-savoredible-souvenirs"
          element={<ShoppingLocalFindsSavorEdibleSouvenirs />}
        />
        <Route path="/CricketLivePage" element={<CricketLivePage />} />
        {/* Shopping Pages */}
        {/* Place to Visit */}
        <Route
          path="/visit/place-to-visit/chennai-fort"
          element={<PlacetoVisitHistoricFort />}
        />
        <Route
          path="/visit/place-to-visit/ancient-temples-in-chennai"
          element={<PlacetoVisitAncientTemples />}
        />
        <Route
          path="/visit/place-to-visit/museums-in-chennai"
          element={<PlacetoVisitStateMuseum />}
        />
        <Route
          path="/visit/place-to-visit/cultural-places-in-chennai"
          element={<PlacetoVisitCulturalFoundations />}
        />
        <Route
          path="/visit/place-to-visit/artist-village-chennai"
          element={<PlacetoVisitArtistsVillages />}
        />
        <Route
          path="/visit-placetovisit-urban-beaches"
          element={<PlacetoVisitUrbanBeaches />}
        />
        <Route
          path="/visit/place-to-visit/malls-in-chennai"
          element={<PlacetoVisitModernMalls />}
        />
        <Route
          path="/visit/place-to-visit/botanical-gardens-in-chennai"
          element={<PlacetoVisitBotanicalGardens />}
        />
        {/* Place to Visit */}
        {/* Things to do */}
        <Route
          path="/visit/things-to-do/adventure-places-in-chennai"
          element={<ThingstodoAdventurePlaces />}
        />
        <Route
          path="/visit-thingstodo-bungeejumping"
          element={<ThingstodoBungeeJumping />}
        />
        <Route
          path="/visit-thingstodo-ziplines"
          element={<ThingstodoZiplines />}
        />
        <Route
          path="/visit-thingstodo-horrorhouse"
          element={<ThingstodoHorrorHouse />}
        />
        <Route
          path="/visit-thingstodo-trampolineparks"
          element={<ThingstodoTrampolineParks />}
        />
        <Route
          path="/visit-thingstodo-gamingarcade"
          element={<ThingstodoGamingArcade />}
        />
        <Route
          path="/visit-thingstodo-bowlingalleys"
          element={<ThingstoBowlingAlleys />}
        />
        <Route
          path="/visit/things-to-do/chennai-family-entertainment-centers"
          element={<ThingstoFamilyEntertainmentCenters />}
        />
        <Route
          path="/visit-thingstodo-multiplexes"
          element={<ThingstodoMultiplexes />}
        />
        <Route
          path="/visit/things-to-do/chennai-beaches"
          element={<ThingstodoBeachSideFun />}
        />
        <Route
          path="/visit-thingstodo-turfsports"
          element={<ThingstodoTurfSports />}
        />
        <Route
          path="/visit-thingstodo-naturewalk"
          element={<ThingstodoNatureWalk />}
        />
        <Route path="/visit-thingstodo-gokart" element={<ThingstodoGokart />} />
        {/* Things to do */}
        {/* Food sup pages */}
        <Route
          path="/classicItalianFlavors"
          element={<ClassicItalianFlavors />}
        />
        <Route
          path="/regionalItalianDelights"
          element={<RegionalItalianDelights />}
        />
        <Route path="/aromaticThaiCurries" element={<AromaticThaiCurries />} />
        <Route
          path="/VibrantThaiStreetFood"
          element={<VibrantThaiStreetFood />}
        />
        <Route
          path="/spicySriLankanCurries"
          element={<SpicySriLankanCurries />}
        />
        <Route path="/sriLankanHoppers" element={<SriLankanHoppers />} />
        <Route
          path="/richMalaysianNoodles"
          element={<RichMalaysianNoodles />}
        />
        <Route
          path="/fragrantMalaysianRiceDishes"
          element={<FragrantMalaysianRiceDishes />}
        />
        <Route path="/zestyMexicanTacos" element={<ZestyMexicanTacos />} />
        <Route
          path="/heartyMexicanBurritos"
          element={<HeartyMexicanBurritos />}
        />
        <Route
          path="/flavorfulBurmeseSoups"
          element={<FlavorfulBurmeseSoups />}
        />
        <Route
          path="/aromaticBurmeseCurries"
          element={<AromaticBurmeseCurries />}
        />
        <Route
          path="/classicEuropeanDishes"
          element={<ClassicEuropeanDishes />}
        />
        <Route
          path="/globalContinentalFlavors"
          element={<GlobalContinentalFlavors />}
        />
        <Route
          path="/richNorthIndianCurries"
          element={<RichNorthIndianCurries />}
        />
        <Route path="/tandooriDelights" element={<TandooriDelights />} />
        <Route
          path="/delicateJapaneseSushi"
          element={<DelicateJapaneseSushi />}
        />
        <Route path="/savoryJapaneseRamen" element={<SavoryJapaneseRamen />} />
        <Route
          path="/freshMediterraneanSalads"
          element={<FreshMediterraneanSalads />}
        />
        <Route
          path="/grilledMediterraneanSpecialties"
          element={<GrilledMediterraneanSpecialties />}
        />
        <Route
          path="/coastalandreginalspecialist"
          element={<CoastalandReginalSpecialist />}
        />
        <Route path="/dimsumandnoodles" element={<DimSumandNoodles />} />
        <Route
          path="/authenticchinesemains"
          element={<AuthenticChineseMains />}
        />
        <Route
          path="/breakfasttiffinstaples"
          element={<BreakfastTiffinStaples />}
        />
        <Route
          path="/traditionalsouthindianmealsthali"
          element={<TraditionalSouthIndianMealsThali />}
        />
        {/* utlities */}
        <Route path="/NorthChennai" element={<NorthChennai />} />
        <Route path="/SouthChennai" element={<SouthChennai />} />
        <Route path="/WestChennai" element={<WestChennai />} />
        {/* Food sup pages */}
        <Route path="/faqs" element={<Faq />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
        <Route path="/icon-of-the-july-month" element={<Iconofthemonth />} />
        <Route
          path="/icon-of-the-oct-month-2025"
          element={<IconofthemonthOct />}
        />
        <Route
          path="/icon-of-the-dec-month-2025"
          element={<IconofthemonthFebAruna />}
        />
        <Route
          path="/icon-of-the-jan-month-2026"
          element={<IconofthemonthMarchKamakotti />}
        />
        <Route
          path="/icon-of-the-march-month-2026"
          element={<IconofthemonthAprilSowmiyaSwaminathan />}
        />

        <Route
          path="/super-chennai-icon-of-aug-2025"
          element={<IconofthemonthAugust />}
        />
        <Route
          path="/super-chennai-icon-of-sep-2025"
          element={<IconofthemonthSeptember />}
        />
        <Route
          path="/super-chennai-icon-of-sep-2025-1"
          element={<IconofthemonthSeptember1 />}
        />
        <Route
          path="/icon-of-the-feb-month-2026"
          element={<IconofthemonthDec />}
        />
        <Route
          path="/super-chennai-icon-of-jan-2026"
          element={<Iconofthemontjahabar />}
        />
        <Route
          path="/super-chennai-icon-of-nov-2025"
          element={<IconofthemonthNov />}
        />
        <Route
          path="/icon-of-the-april-month-2026"
          element={<IconofthemonthBharathyBhaskar />}
        />
        <Route
          path="/icon-of-the-may-month-2026"
          element={<IconofthemonthVSriram />}
        />

        <Route
          path="/icon-of-the-june-month-2026"
          element={<IconofthemonthArunJain />}
        />
        <Route
          path="/superchennai-events-details/:url"
          element={<EventsDetails />}
        />
        <Route path="contests/chennai-quiz" element={<ChennaiQuiz />} />
        {/* temprory url redirect ############### */}
        <Route
          path="/superchennai-quiz"
          element={<Navigate to="/contests/chennai-quiz" replace />}
        />
        <Route
          path="/fun-quiz-competition-trivia-night"
          element={<Navigate to="/contests/chennai-quiz" replace />}
        />
        <Route
          path="/super-chennai-contests-quiz"
          element={<Navigate to="/contests/chennai-quiz" replace />}
        />
        <Route
          path="/events-in-chennai/deva-live-concert-90s-tamil-hits-"
          element={
            <Navigate
              to="/events-in-chennai/deva-live-concert-90s-tamil-hits"
              replace
            />
          }
        />
        <Route
          path="/www.superchennai.com/manifesto"
          element={
            <Navigate to="https://manifesto.superchennai.com/welcome" replace />
          }
        />
        <Route path="/quizform" element={<QuizForm />} />
        <Route path="/quiz-checkout" element={<QuizFormCheckout />} />
        {/* ChennaiQuiz */}
        <Route path="/trending-chennai/:slug" element={<TrendingDetails />} />
        <Route path="/ipl/:slug" element={<CricketDetails />} />
        <Route path="/eventsimman" element={<EventsImman />} />
        <Route path="/eventsvishal" element={<EventsVishal />} />
        <Route path="/eventsspeed" element={<EventsSpeed />} />
        <Route path="/eventsstarngersmeet" element={<EventsStrangersMeet />} />
        <Route
          path="/eventschennaibusinessnetwork"
          element={<EventsChennaiBusinessNetwork />}
        />
        <Route
          path="/eventstechinnovaters"
          element={<EventsTechInnovaters />}
        />
        <Route path="/eventstechstartups" element={<EventsStartups />} />
        {/* Events-Pages */}
        {/* ---------Sub-pages--------- */}
        {/* new pages Start*/}
        <Route path="/ChennaiNightLife" element={<NightLifeInChennai />} />
        {/* Dhinesh Work */}
        <Route path="/work/chennai-networks" element={<ChennaiNetworks />} />
        <Route
          path="/live/healthcare-in-chennai"
          element={<ChennaiHealthcare />}
        />
        <Route
          path="/chennaientertainment"
          element={<ChennaiEntertainment />}
        />
        <Route path="/chennaisports" element={<ChennaiSports />} />
        {/* Dhinesh Work */}
        <Route path="/SportChennai" element={<SportsInChennai />} />
        <Route
          path="/visit/accomadation/luxury-hotels-in-chennai"
          element={<Luxuryhotels />}
        />
        <Route
          path="/visit/restaurants-in-chennai"
          element={<RestaurantsInChennai />}
        />
        <Route
          path="/visit/accomadation/affordable-hotels-in-chennai"
          element={<Midrangehotels />}
        />
        <Route
          path="/visit/accomadation/budget-stay-in-chennai"
          element={<BudgetStays />}
        />
        <Route
          path="/visit/accomadation/serviced-apartments-in-chennai"
          element={<Servicedapartments />}
        />
        <Route
          path="/visit/accomadation/resorts-in-chennai"
          element={<Resortsandvillas />}
        />
        {/* Anthony Anna Works */}
        <Route
          path="/taste-of-Thailand-in-Chennai"
          element={<TasteofThailandinChennai />}
        />
        <Route
          path="/italian-Cuisine-in-Chennai"
          element={<ItalianCuisineinChennai />}
        />
        <Route
          path="/south-Indian-Restaurants-in-Chennai"
          element={<SouthIndianRestaurantsinChennai />}
        />
        <Route
          path="/Chinese-Cuisine-in-Chennai"
          element={<ChineseCuisineinChennai />}
        />
        <Route
          path="/North-Indian-Restaurants-in-Chennai"
          element={<NorthIndianRestaurantsinChennai />}
        />
        <Route
          path="/Sri-Lankan-Cuisine-in-Chennai"
          element={<SriLankanCuisineinChennai />}
        />
        <Route
          path="/Continental-Cuisine-in-Chennai"
          element={<ContinentalCuisineinChennai />}
        />
        <Route
          path="/Malaysian-Flavors-in-Chennai"
          element={<MalaysianFlavorsinChennai />}
        />
        <Route
          path="/Mexican-Cuisine-in-Chennai"
          element={<MexicanCuisineinChennai />}
        />
        <Route
          path="/Japanese-Cuisine-in-Chennai"
          element={<JapaneseCuisineinChennai />}
        />
        <Route
          path="/Korean-Cuisine-in-Chennai"
          element={<KoreanCuisineinChennai />}
        />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/quizthankyou" element={<QuizThankyou />} />
        <Route path="/thank-you" element={<ThankyouForContest />} />
        {/* MexicanCuisineinChennai */}
        {/* investsup pages */}
        <Route path="/It-Chennai" element={<ItChennai />} />
        <Route path="/Fintech-in-Chennai" element={<FintechChennai />} />
        <Route
          path="/DeepTech-AI-Startups-in-Chennai"
          element={<DeepTechAIStartupsinChennai />}
        />
        <Route path="/Automotive" element={<Automotive />} />
        <Route path="/EduTech" element={<EduTech />} />
        <Route path="/surfing" element={<Surfing />} />
        {/* innovate pages start */}
        {/* Pride-of-Chennai */}
        <Route path="/hall-of-fame" element={<PrideofChennai />} />
        <Route path="/chennai-apps" element={<ChennaiApp />} />
        {/* Explore Discovery Routes */}
        <Route path="/explore" element={<ExploreDiscovery />} />
        <Route path="/explore/:slug" element={<ExploreDiscovery />} />
      </Routes>

      {/*################################# NEWS LETTER ######################################## */}

      {!hideNewsletter && (
        <section className="signup FormIframeSection" id="newsletterId">
          <div className="socialChennaiContent NewsletterContent">
            <h4>Newsletter</h4>
            <p>
              Weekly updates on what’s new, now, and next in Chennai, from food
              to startups!
            </p>
          </div>
          <NewsletterForm />
          {/* <iframe
            src="https://superchennai.substack.com/embed"
            width="480"
            height="320"
            style={{ border: "1px solid #EEE", background: "white" }}
            frameBorder="0"
            scrolling="no"
          ></iframe> */}
        </section>
      )}

      <Footer />
      {/* </Router> */}
      {/* MenuBar */}

      <AnimatePresence>
        {menuBar && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{
              x: "0%",
              opacity: 1,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            exit={{
              x: "100%",
              opacity: 0,
              transition: { duration: 0.4, ease: "easeIn" },
            }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100vh",
              zIndex: 100000000,
              overflowY: "auto",
            }}
          >
            <MenuBar setMenuBar={setMenuBar} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MenuBar */}

      <AnimatePresence>
        {menuBar1 && (
          <div className="mobileSearchSectionsRow">
            <div className="searchInputFormbanner">
              <form className="searchInputForm" onSubmit={handleSearch}>
                <input
                  placeholder="Experience Chennai"
                  value={query}
                  onChange={handleInputChange}
                />
                <button type="submit" disabled={loading}>
                  {loading ? <span className="spinner"></span> : "Search"}
                </button>{" "}
              </form>
              {suggestions.length > 0 && (
                <ul className="suggestionsList">
                  {suggestions.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => handleSuggestionClick(item.searchText)}
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div
              className="mobileCloseButtoniMAGE"
              onClick={() => setMenuBar1(false)}
            >
              <img src="/images/HomePage-Images/Icons/close-x.svg" alt="" />
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
