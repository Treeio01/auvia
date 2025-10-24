import FAQSection from "@/Components/Landing/FaqSection";
import { Link, Head } from "@inertiajs/react";
import Header from "@/Components/Landing/Header";
import { useEffect, useState } from "react";
import Roadmap from "@/Components/Landing/Roadmap";
import Leaderboard from "@/Components/Landing/Leaderboard";
import Features from "@/Components/Landing/Features";
import MobileMenu from "@/Components/Landing/MobileMenu";
import About from "@/Components/Landing/About";
import HowItWorks from "@/Components/Landing/HowItWorks";
import Footer from "@/Components/Landing/Footer";
import {usePage} from "@inertiajs/react";
export default function Landing() {
    const [isLoaded, setIsLoaded] = useState(false);
    const {props} = usePage();
    useEffect(() => {
        function handleLoaded() {
            setIsLoaded(true);
        }

        if (document.readyState === "complete") {
            handleLoaded();
        } else {
            window.addEventListener("load", handleLoaded);
            return () => window.removeEventListener("load", handleLoaded);
        }
    }, []);

    return (
        <>
            <div className="flex flex-col items-center w-full bg-[#F8F8F8] overflow-x-hidden">
                <Head title="Auvia — Trust Layer for Solana." />
                <div className={`loader${isLoaded ? " fade-out" : ""}`}>
                    <img src="/img/logo.svg" className="loader_image" alt="" />
                </div>
                <div className="flex w-full justify-center py-3 bg-[#080808]/4 border border-[#080808]/4">
                    <span className="text-black leading-[150%] text-center">
                        {props.settings.text}{" "}
                        <span className="underline">{props.settings.underline_text}</span>
                    </span>
                </div>
                <Header></Header>
                <About twitter={props.settings.twitter}></About>
                <HowItWorks></HowItWorks>
                <Features></Features>
                <Leaderboard></Leaderboard>
                <Roadmap></Roadmap>
                <FAQSection></FAQSection>
                <Footer></Footer>
            </div>
        </>
    );
}
