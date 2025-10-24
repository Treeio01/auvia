import { useConnectWallet } from "@privy-io/react-auth";
import { useForm } from "@inertiajs/react";

export default function Leaderboard() {

    const form1 = useForm({ address: "" });

    const { connectWallet } = useConnectWallet({
        onSuccess: ({ wallet }) => {
            form.data.address = wallet.address
            form1.post("/user/register");
        },
        onError: (e) => console.error("❌ Connect error", e),
    });
    return (
        <section
            id="leaderboard"
            className="flex flex-col gap-8 mt-[72px] items-center w-full max-w-[1440px]"
            data-aos="fade-up"
            data-aos-duration="900"
        >
            <div
                className="flex flex-col gap-4 items-center max-w-[888px] w-full"
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="900"
            >
                <span
                    className="text-secondary text-[32px] leading-[100%] font-semibold"
                    data-aos="fade-up"
                    data-aos-delay="200"
                    data-aos-duration="900"
                >
                    Leaderboard
                </span>
                <span
                    className="text-lg leading-[150%] text-center font-medium text-black/50"
                    data-aos="fade-up"
                    data-aos-delay="300"
                    data-aos-duration="900"
                >
                    Auvia highlights the most trusted contributors — those who
                    help the community stay informed and protected. <br /> Active
                    reporters earn reputation as their contributions get
                    verified — shaping a transparent culture of accountability.
                </span>
            </div>
            <div
                className="flex bg-black relative overflow-hidden w-full justify-between rounded-sm border border-black/4 p-8"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="900"
            >
                <div className="flex items-center z-50 justify-between flex-col min-h-[364px]">
                    <div className="flex bg-white p-1.5 rounded-[6px]">
                        <div className="flex border-t border-l border-red rounded-tl-sm min-w-[12px] min-h-[12px]"></div>
                    </div>
                    <div className="flex bg-white p-1.5 rounded-[6px]">
                        <div className="flex border-b border-l border-green rounded-bl-sm min-w-[12px] min-h-[12px]"></div>
                    </div>
                </div>
                <img
                    src="/img/leaderbord-text.svg"
                    className="min-w-[1678px] absolute left-1/2 top-1/2 -translate-1/2"
                    alt=""
                    data-aos="fade-left"
                    data-aos-delay="500"
                    data-aos-duration="1000"
                />
                <img
                    src="/img/leaderbord-img.svg"
                    className="absolute min-w-[2160px] top-[-430px] left-1/2 -translate-x-1/2 z-40"
                    alt=""
                    data-aos="fade-right"
                    data-aos-delay="600"
                    data-aos-duration="1000"
                />
                <button onClick={() =>
                            connectWallet({
                                walletChainType: "solana-only",
                            })
                        }
                    className="rounded-full py-3.5 px-6 bg-linear-to-r from-secondary via-[#2D2D2D] to-secondary z-[90] absolute bottom-[16px] left-1/2 -translate-x-1/2 hover:opacity-85 transition-opacity ease-in-out duration-300"
                    data-aos="zoom-in-up"
                    data-aos-delay="700"
                    data-aos-duration="900"
                >
                    <span className="text-[#FFFDFD] text-lg  leading-[100%] font-medium">
                        Try Dashboard
                    </span>
                </button>

                <div className="flex items-center z-50 justify-between flex-col min-h-[364px]">
                    <div className="flex bg-white p-1.5 rounded-[6px]">
                        <div className="flex border-t border-r border-green rounded-tr-sm min-w-[12px] min-h-[12px]"></div>
                    </div>
                    <div className="flex bg-white p-1.5 rounded-[6px]">
                        <div className="flex border-b border-r border-red rounded-br-sm min-w-[12px] min-h-[12px]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
