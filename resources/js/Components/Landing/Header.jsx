import { useEffect, useRef, useState } from "react";
import MobileMenu from "./MobileMenu";
import { useConnectWallet } from "@privy-io/react-auth";
import { useForm } from "@inertiajs/react";

const NAV_LINKS = [
    { href: "#about", label: "About" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#features", label: "Features" },
    { href: "#leaderboard", label: "Leaderboard" },
    { href: "#roadmap", label: "Roadmap" },
    { href: "#faq", label: "FAQ" },
];

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const [activeLink, setActiveLink] = useState("#about");

    const form = useForm({ address: "" });

    const { connectWallet } = useConnectWallet({
        onSuccess: ({ wallet }) => {
            form.data.address = wallet.address
            form.post("/user/register");
        },
        onError: (e) => console.error("❌ Connect error", e),
    });

    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        }
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
        const body = document.body;
        if (isMobileMenuOpen) {
            body.classList.add("menu-open");
        } else {
            body.classList.remove("menu-open");
        }
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const syncActiveLink = () => {
            const { hash } = window.location;
            setActiveLink(hash);
        };

        syncActiveLink();
        window.addEventListener("hashchange", syncActiveLink);

        return () => window.removeEventListener("hashchange", syncActiveLink);
    }, []);

    useEffect(() => {
        const headerElement = headerRef.current;
        if (!headerElement) {
            return;
        }

        const updateStickyState = () => {
            const currentHeader = headerRef.current;
            if (!currentHeader) {
                return;
            }

            const headerHeight = currentHeader.offsetHeight;
            const shouldStick = window.scrollY >= headerHeight;

            currentHeader.classList.toggle("is-sticky", shouldStick);
            document.body.style.paddingTop = shouldStick
                ? `${headerHeight}px`
                : "";
        };

        updateStickyState();
        window.addEventListener("scroll", updateStickyState);
        window.addEventListener("resize", updateStickyState);

        return () => {
            window.removeEventListener("scroll", updateStickyState);
            window.removeEventListener("resize", updateStickyState);
            if (headerElement) {
                headerElement.classList.remove("is-sticky");
            }
            document.body.style.paddingTop = "";
        };
    }, []);

    const handleNavClick = (href) => () => {
        setActiveLink(href);
    };

    return (
        <>
            <header ref={headerRef} className="mt-6 w-full">
                <div
                    className="flex w-full items-center justify-between max-w-[1440px] px-4 lg:px-0 mx-auto"
                    data-aos="fade-down"
                    data-aos-duration="800"
                >
                    <h1
                        className="text-[32px] text-[#171717] font-bold leading-[100%]"
                        data-aos="fade-right"
                        data-aos-duration="900"
                    >
                        AUVIA
                    </h1>
                    <ul
                        className="hidden lg:flex items-center gap-6"
                        data-aos="fade"
                        data-aos-delay="200"
                        data-aos-duration="900"
                    >
                        {NAV_LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    onClick={handleNavClick(href)}
                                    className={`header__link${
                                        activeLink === href ? " active" : ""
                                    }`}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <button
                        onClick={() =>
                            connectWallet({
                                walletChainType: "solana-only",
                            })
                        }
                        className="hidden lg:flex bg-secondary hover:opacity-80 ease-in-out duration-300 transition-opacity relative py-3.5 px-6 rounded-full bg-linear-to-b from-secondary via-[#2D2D2D] to-secondary shadow-[0_4px_8px_0_rgba(0,0,0,0.30)]"
                        data-aos="zoom-in"
                        data-aos-delay="300"
                        data-aos-duration="900"
                    >
                        <span className="text-lg leading-[100%] text-[#FFFDFD]">
                            Try Dashboard
                        </span>
                        <svg
                            className="absolute bottom-[calc(-100%-14px)] translate-y-1/2 left-[40px]"
                            width="44"
                            height="88"
                            viewBox="0 0 44 88"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M34.1156 86.6603C32.5815 86.7085 28.8042 86.6372 24.1625 85.1617C22.8751 84.7524 21.9272 84.0874 19.7063 82.336C17.4854 80.5847 14.0598 77.6587 11.9941 75.8078C9.25203 73.3508 7.70548 70.7354 5.68721 66.7669C4.61236 64.6534 3.66762 62.2231 2.93187 60.031C2.19612 57.8389 1.75755 55.9294 1.47191 53.3574C0.835801 47.63 0.989895 44.0533 1.10107 43.4819C1.44595 41.7092 3.00179 39.6464 5.75671 37.1738C7.71275 35.4183 10.1416 34.3457 12.6353 33.3358C15.755 32.0723 19.952 31.5328 23.8638 31.0298C26.4862 30.6925 28.0321 31.0526 29.0222 31.4009C29.949 31.7269 31.0671 32.5554 33.0888 34.4239C36.5345 37.6084 39.0052 41.1718 40.4152 43.4712C42.8068 47.3714 42.3472 50.8647 41.8077 52.8116C41.0548 55.5287 36.2042 57.7066 34.1517 58.5893C30.5854 60.123 25.4526 58.6485 23.1482 57.2577C20.2708 55.521 19.2108 53.3133 18.1875 51.3687C17.6078 50.267 17.2541 48.7166 16.9175 46.1472C16.3827 42.0656 16.6798 39.2655 17.5026 36.8477C18.2435 34.6705 19.8773 30.648 23.0075 24.8153C26.1376 18.9826 30.7752 11.4831 33.375 7.22015C35.9749 2.95718 36.3965 2.158 36.4774 1.77599C37.2132 -1.69989 27.3723 7.66404 28.3013 7.04758C33.2236 3.78149 37.1798 1.42064 37.6134 1.26431C37.9856 1.13009 37.5342 4.91791 36.9013 10.0807C36.6862 12.1679 36.6862 13.1735 36.8499 14.1642C37.0136 15.1549 37.341 16.1004 37.6784 17.0746"
                                stroke="black"
                                strokeOpacity="0.2"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>

                    <button
                        id="mobileMenu"
                        className="flex cursor-pointer gap-4 z-40 p-1 border border-black rounded-[6px] lg:hidden"
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    >
                        <svg
                            width="25px"
                            height="25px"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4 6H20M4 12H20M4 18H20"
                                stroke="black"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
            </header>
            {isMobileMenuOpen && (
                <div
                    className="backdrop active"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                navLinks={NAV_LINKS}
                activeLink={activeLink}
                onNavigate={setActiveLink}
                button={
                    <button
                        onClick={() =>
                            connectWallet({
                                walletChainType: "solana-only",
                            })
                        }
                        className="flex bg-secondary hover:opacity-80 ease-in-out duration-300 transition-opacity relative py-3.5 px-6 rounded-full bg-linear-to-b from-secondary via-[#2D2D2D] to-secondary shadow-[0_4px_8px_0_rgba(0,0,0,0.30)]"
                        data-aos="zoom-in"
                        data-aos-delay="300"
                        data-aos-duration="900"
                    >
                        <span className="text-lg leading-[100%] text-[#FFFDFD]">
                            Try Dashboard
                        </span>
                        <svg
                            className="absolute bottom-[calc(-100%-14px)] translate-y-1/2 left-[40px]"
                            width="44"
                            height="88"
                            viewBox="0 0 44 88"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M34.1156 86.6603C32.5815 86.7085 28.8042 86.6372 24.1625 85.1617C22.8751 84.7524 21.9272 84.0874 19.7063 82.336C17.4854 80.5847 14.0598 77.6587 11.9941 75.8078C9.25203 73.3508 7.70548 70.7354 5.68721 66.7669C4.61236 64.6534 3.66762 62.2231 2.93187 60.031C2.19612 57.8389 1.75755 55.9294 1.47191 53.3574C0.835801 47.63 0.989895 44.0533 1.10107 43.4819C1.44595 41.7092 3.00179 39.6464 5.75671 37.1738C7.71275 35.4183 10.1416 34.3457 12.6353 33.3358C15.755 32.0723 19.952 31.5328 23.8638 31.0298C26.4862 30.6925 28.0321 31.0526 29.0222 31.4009C29.949 31.7269 31.0671 32.5554 33.0888 34.4239C36.5345 37.6084 39.0052 41.1718 40.4152 43.4712C42.8068 47.3714 42.3472 50.8647 41.8077 52.8116C41.0548 55.5287 36.2042 57.7066 34.1517 58.5893C30.5854 60.123 25.4526 58.6485 23.1482 57.2577C20.2708 55.521 19.2108 53.3133 18.1875 51.3687C17.6078 50.267 17.2541 48.7166 16.9175 46.1472C16.3827 42.0656 16.6798 39.2655 17.5026 36.8477C18.2435 34.6705 19.8773 30.648 23.0075 24.8153C26.1376 18.9826 30.7752 11.4831 33.375 7.22015C35.9749 2.95718 36.3965 2.158 36.4774 1.77599C37.2132 -1.69989 27.3723 7.66404 28.3013 7.04758C33.2236 3.78149 37.1798 1.42064 37.6134 1.26431C37.9856 1.13009 37.5342 4.91791 36.9013 10.0807C36.6862 12.1679 36.6862 13.1735 36.8499 14.1642C37.0136 15.1549 37.341 16.1004 37.6784 17.0746"
                                stroke="black"
                                strokeOpacity="0.2"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                }
            />
        </>
    );
}
