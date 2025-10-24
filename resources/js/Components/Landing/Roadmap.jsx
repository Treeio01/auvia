export default function Roadmap() {
    return (
        <section
            id="roadmap"
            className="flex flex-col gap-8 mt-[72px] items-center w-full max-w-[1440px]"
            data-aos="fade-up"
            data-aos-duration="950"
        >
            <div
                className="flex flex-col gap-4 items-center max-w-[513px] w-full"
                data-aos="fade-down"
                data-aos-duration="700"
            >
                <span className="text-secondary text-[32px] leading-[100%] font-semibold">
                    Roadmap
                </span>
                <span className="text-lg leading-[150%] text-center font-medium text-black/50">
                    Step by step, Auvia evolves into Solana’s trust layer —
                    expanding transparency, reputation tools, and community
                    rewards.
                </span>
            </div>
            <div className="flex w-full gap-4 justify-center flex-wrap">

                <div
                    className="flex flex-col gap-4 w-full max-w-[469px] bg-white p-8 border border-black/4 rounded-2xl"
                    data-aos="zoom-in"
                    data-aos-delay="0"
                >
                    <span className="text-black text-2xl leading-[110%] font-medium">
                        Completed (before Oct 2025):
                    </span>
                    <div className="flex min-h-[1px] w-full bg-green"></div>
                    <ol className="list-disc list-outside pl-6 max-w-[470px] space-y-4">
                        <li className="text-lg leading-[110%] text-black/70">
                            Twitter account launched and community activity
                            established.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Website built and MVP interface finalized.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            AI-assisted analysis for Dev profiles integrated.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Reputation system v1 tested with community
                            reporters.
                        </li>
                    </ol>
                </div>

                <div
                    className="flex flex-col gap-4 w-full max-w-[469px] bg-white p-8 border border-black/4 rounded-2xl"
                    data-aos="zoom-in"
                    data-aos-delay="200"
                >
                    <span className="text-black text-2xl leading-[110%] font-medium">
                        In Progress (Q4 2025):
                    </span>
                    <div className="flex min-h-[1px] w-full bg-[#FFBE3B]"></div>
                    <ol className="list-disc list-outside pl-6 max-w-[470px] space-y-4">
                        <li className="text-lg leading-[110%] text-black/70">
                            Public launch of Auvia beta on web.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Reporter reputation scoring refinement and
                            moderation panel setup.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Launch of the Auvia token to power community rewards
                            and ecosystem growth.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            UI polishing and animation pass for main dashboard.
                        </li>
                    </ol>
                </div>

                <div
                    className="flex flex-col gap-4 w-full max-w-[469px] bg-white p-8 border border-black/4 rounded-2xl"
                    data-aos="zoom-in"
                    data-aos-delay="375"
                >
                    <span className="text-black text-2xl leading-[110%] font-medium">
                        Upcoming (Q1–Q2 2026):
                    </span>
                    <div className="flex min-h-[1px] w-full bg-red"></div>
                    <ol className="list-disc list-outside pl-6 max-w-[470px] space-y-4">
                        <li className="text-lg leading-[110%] text-black/70">
                            Expansion of Dev rating analytics (trend graphs and
                            comparative insights).
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Reporter profiles with detailed contribution stats.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Partnership integrations with analytic dashboards
                            and community tools.
                        </li>
                        <li className="text-lg leading-[110%] text-black/70">
                            Localization for global audience.
                        </li>
                    </ol>
                </div>
            </div>
        </section>
    );
}
