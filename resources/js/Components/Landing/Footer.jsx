import { useEffect, useState } from "react";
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

export default function Footer() {
    const [activeLink, setActiveLink] = useState("");
    const form2 = useForm({ address: "" });

    const { connectWallet } = useConnectWallet({
        onSuccess: ({ wallet }) => {
            form2.data.address = wallet.address;
            form2.post("/user/register");
        },
        onError: (e) => console.error("❌ Connect error", e),
    });
    useEffect(() => {
        const syncActiveLink = () => {
            const { hash } = window.location;
            setActiveLink(hash);
        };

        syncActiveLink();
        window.addEventListener("hashchange", syncActiveLink);

        return () => window.removeEventListener("hashchange", syncActiveLink);
    }, []);

    const handleNavClick = (href) => () => {
        setActiveLink(href);
    };

    return (
        <footer className="w-full flex flex-col gap-12 max-w-[1440px] mb-[91px]">
            <div className="flex w-full mt-[72px] items-center justify-between">
                <h1 className="text-[32px] text-[#171717] font-bold leading-[100%]">
                    AUVIA
                </h1>
                <ul className="hidden lg:flex items-center gap-6">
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
                <div className="flex items-center">
                    <a
                        href="#about"
                        className="flex p-3 rounded-full bg-white border border-black shadow-[0_4px_8px_0_rgba(0,0,0,0.30)]"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M12.7071 4.29289C12.3166 3.90237 11.6834 3.90237 11.2929 4.29289L4.29289 11.2929C3.90237 11.6834 3.90237 12.3166 4.29289 12.7071C4.68342 13.0976 5.31658 13.0976 5.70711 12.7071L11 7.41421L11 19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19L13 7.41421L18.2929 12.7071C18.6834 13.0976 19.3166 13.0976 19.7071 12.7071C20.0976 12.3166 20.0976 11.6834 19.7071 11.2929L12.7071 4.29289Z"
                                fill="black"
                            />
                        </svg>
                    </a>
                    <button
                        onClick={() =>
                            connectWallet({
                                walletChainType: "solana-only",
                            })
                        }
                        className="hidden lg:flex bg-secondary hover:opacity-80 ease-in-out duration-300 transition-opacity relative py-3.5 px-6 rounded-full bg-linear-to-b from-secondary via-[#2D2D2D] to-secondary shadow-[0_4px_8px_0_rgba(0,0,0,0.30)]"
                    >
                        <span className="text-lg leading-[100%] text-[#FFFDFD]">
                            Try Dashboard
                        </span>
                    </button>
                </div>
            </div>
            <div className="flex w-full items-center justify-between">
                <span className="text-black/60 leading-[100%]">
                    Concept & design by{" "}
                    <span className="underline">Auvia Core Lab</span> — part of
                    the Auvia ecosystem.
                </span>
                <span className="text-black/60 leading-[100%]">
                    © 2025 Auvia Lab. All rights reserved.
                </span>
            </div>
        </footer>
    );
}
