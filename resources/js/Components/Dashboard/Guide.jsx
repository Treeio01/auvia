export default function Guide({reports}) {
    return (
        <>
            <div className="flex w-full flex-col gap-4">
                <span className="text-black text-2xl font-semibold leading-[100%]">
                    Guide for a new user
                </span>
                <div className="flex w-full flex-wrap justify-center gap-4 ">
                    <div
                        className="flex w-full max-w-[597px] p-8 flex-col gap-4 bg-green/12 rounded-2xl border border-green">
                        <span className="text-black font-semibold text-xl leading-[100%]">
                            To do:
                        </span>
                        <span className="text-black/50 leading-[150%] text-lg font-medium ">
                            <span className="text-black underline">
                                Find a Dev.
                            </span>{" "}
                            Search by X nickname (without “@”) and open their
                            profile to explore key details.
                        </span>
                        <span className="text-black/50 leading-[150%] text-lg font-medium ">
                            <span className="text-black underline">
                                Check their rating.
                            </span>{" "}
                            Review the Dev’s rating, AI summary, and community
                            feedback — all in one glance.
                        </span>
                        <span className="text-black/50 leading-[150%] text-lg font-medium ">
                            <span className="text-black underline">
                                Add your report.
                            </span>{" "}
                            Share your experience, add evidence if possible, and
                            help others trade safely.
                        </span>
                        <span className="text-black underline leading-[150%] text-lg font-medium ">
                            Get Analyst status!
                        </span>
                        <div className="flex min-h-[1px] bg-green w-full"></div>
                    </div>
                    <div
                        className="flex w-full max-w-[597px] p-8 flex-col gap-4 bg-black/2 rounded-2xl border border-black/6">
                        <span className="text-black font-semibold text-xl leading-[100%]">
                            How it works
                        </span>
                        <span className="leading-[150%] text-lg text-black/50">
                            Write clear and verifiable reports — every action
                            you take helps build collective trust. <br/> Each
                            verified report strengthens the ecosystem and
                            increases your personal reputation. <br/> The more
                            precise your insights, the faster you rise: verified
                            posts, consistent accuracy, and community validation
                            all contribute to your next level. <br/> Auvia
                            rewards consistency and clarity — not quantity.{" "}
                            <br/> Stay objective, use public data, and help
                            others trade smarter.
                        </span>
                        <div className="flex min-h-[1px] bg-green w-full"></div>
                    </div>
                    <div
                        className="flex w-full max-w-[597px] p-8 flex-col gap-4 bg-black/2 rounded-2xl border border-black/6">
                        <span className="text-black font-semibold text-xl leading-[100%]">
                            Profile statistics:
                        </span>
                        <div className="flex flex-col gap-4 w-full">
                            <div className="flex items-center w-full justify-between">
                                <span className="text-lg leading-[150%] text-black/50">
                                    Your Reputation
                                </span>
                                <span className="text-lg leading-[150%] text-black/50">
                                    Beginner
                                </span>
                            </div>
                            <div className="flex items-center w-full justify-between">
                                <span className="text-lg leading-[150%] text-black/50">
                                    Reports
                                </span>
                                <span className="text-lg leading-[150%] text-black/50">
                                    {reports}
                                </span>
                            </div>
                            <div className="flex items-center w-full justify-between">
                                <span className="text-lg leading-[150%] text-black/50">
                                    Verifications
                                </span>
                                <span className="text-lg leading-[150%] text-black/50">
                                    0
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
