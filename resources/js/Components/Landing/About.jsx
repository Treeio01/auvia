export default function About({twitter}) {
    return (

        <section
            id="about"
            className="flex flex-col gap-[56px] items-center w-full max-w-[1440px] mt-[108px]"
            data-aos="fade-up"
            data-aos-duration="700"
        >
            <div
                className="flex w-full max-w-[891px] flex-col items-center gap-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
            >
                <div className="flex relative flex-col items-center w-full">
                    <img src="/img/loop1.png" className="max-w-[38px] absolute left-[-35px] top-[-16px]" alt="" />
                    <div className="flex gap-3 w-full items-center" data-aos="fade-right" data-aos-duration="700">
                        <span className="text-[64px] gap-3 leading-[119%] text-secondary font-semibold items-center text-center">
                            Discover verified
                        </span>
                        <div className="flex w-full max-w-[64px] min-h-[64px] max-h-[64px] relative">
                            <img
                                src="/img/main-text-icon-1.svg"
                                className="absolute w-full left-1/2 top-1/2 -translate-1/2 min-w-[104px]"
                                alt=""
                                data-aos="zoom-in"
                                data-aos-duration="800"
                                data-aos-delay="200"
                            />
                        </div>
                        <span className="text-[64px] gap-3 leading-[119%] text-secondary font-semibold items-center text-center">
                            developers.
                        </span>
                    </div>
                    <div className="flex gap-3 w-full items-center justify-center" data-aos="fade-left" data-aos-duration="700" data-aos-delay="150">
                        <span className="text-[64px] gap-3 leading-[119%] text-secondary font-semibold items-center text-center">
                            Trade
                        </span>
                        <div className="flex w-full max-w-[64px] min-h-[64px] max-h-[64px] relative">
                            <img
                                src="/img/main-text-icon-2.svg"
                                className="absolute w-full left-1/2 top-1/2 -translate-1/2 min-h-[102px] min-w-[106px]"
                                alt=""
                                data-aos="zoom-in"
                                data-aos-duration="800"
                                data-aos-delay="300"
                            />
                        </div>
                        <span className="text-[64px] gap-3 leading-[119%] text-secondary font-semibold items-center text-center">
                            smarter, not riskier.
                        </span>
                    </div>
                </div>
                <span
                    className="text-black/50 leading-[150%] text-lg font-medium text-center max-w-[637px]"
                    data-aos="fade-up"
                    data-aos-duration="700"
                    data-aos-delay="200"
                >
                    Analyze every developer’s trust profile — powered by
                    AI and community validation. Stay one step ahead and
                    avoid projects that hide behind hype.
                </span>
                <button
                    onClick={() => { window.location.href = twitter; }}
                    className="py-3.5 px-6 rounded-full border-black border hover:bg-black/5 transition-colors ease-in-out duration-300"
                    data-aos="fade-up"
                    data-aos-duration="700"
                    data-aos-delay="300"
                >
                    <span className="text-black text-lg leading-[100%] font-medium">
                        Visit our X
                    </span>
                </button>
            </div>
            <div
                className="flex w-full relative overflow-hidden min-h-[412px] bg-white rounded-2xl border border-black/4"
                data-aos="zoom-in-up"
                data-aos-duration="900"
                data-aos-delay="250"
            >
                <img
                    src="/img/big-text.svg"
                    className="absolute top-1/2 left-1/2 -translate-1/2"
                    alt=""
                    data-aos="fade"
                    data-aos-delay="400"
                    data-aos-duration="800"
                />
                <img
                    src="/img/about-main-img.svg"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2"
                    alt=""
                    data-aos="fade-up"
                    data-aos-delay="600"
                    data-aos-duration="800"
                />
                <div className="flex min-w-[1540px] min-h-[120px] bg-[#FAFAFA] blur-[15px] absolute bottom-[-60px] left-1/2 -translate-x-1/2 z-50"></div>
                <span className="text-lg leading-[100%] font-medium text-secondary/30 absolute bottom-6 left-6 z-[90]">
                    Truth stands still amid the chaos.
                </span>
                <span className="text-lg leading-[100%] font-medium text-secondary/30 absolute bottom-6 right-6 z-[90]">
                    AUVIA
                </span>
            </div>
        </section>
    );
}
