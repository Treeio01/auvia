export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="flex flex-col gap-8 mt-[112px] items-center w-full max-w-[1440px]"
            data-aos="fade-up"
            data-aos-duration="700"
        >
            <div
                className="flex flex-col gap-4 items-center max-w-[590px] w-full"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
            >
                <span className="text-secondary text-[32px] leading-[100%] font-semibold">
                    How It Works
                </span>
                <span className="text-lg leading-[150%] text-center font-medium text-black/50">
                    Every action leaves a trace — Auvia connects them into a
                    story you can trust. AI and community validation work
                    together to reveal who truly builds.
                </span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-4 w-full">
                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-right"
                    data-aos-duration="800"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="36"
                            height="36"
                            viewBox="0 0 36 36"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M1.5 9.24202V24.3619C1.49998 25.5693 1.49997 26.5658 1.56629 27.3776C1.63518 28.2208 1.78303 28.9958 2.15396 29.7238C2.7292 30.8528 3.64709 31.7707 4.77606 32.3459C5.50406 32.7169 6.27912 32.8647 7.12226 32.9336C7.93405 32.9999 8.93062 32.9999 10.1381 32.9999H25.8619C27.0694 32.9999 28.066 32.9999 28.8777 32.9336C29.7209 32.8647 30.4959 32.7169 31.2239 32.3459C32.3529 31.7707 33.2708 30.8528 33.846 29.7238C34.217 28.9958 34.3648 28.2208 34.4337 27.3776C34.5 26.5658 34.5 25.5693 34.5 24.3619V17.6379C34.5 16.4305 34.5 15.4339 34.4337 14.6221C34.3648 13.779 34.217 13.0039 33.846 12.2759C33.2708 11.147 32.3529 10.2291 31.2239 9.65384C30.4959 9.2829 29.7209 9.13506 28.8777 9.06617C28.0659 8.99984 27.0694 8.99986 25.8619 8.99988H20.4271L19.0851 6.31547C18.6879 5.5186 18.3387 4.81783 17.7946 4.28495C17.3181 3.81823 16.7438 3.46328 16.1132 3.24578C15.3933 2.99746 14.6103 2.9985 13.72 2.99967L7.74218 2.99983C6.95146 2.99981 6.26932 2.99978 5.70746 3.04569C5.11445 3.09414 4.52462 3.20111 3.95705 3.49031C3.11032 3.92174 2.42191 4.61015 1.99048 5.45688C1.70128 6.02445 1.59431 6.61427 1.54586 7.20729C1.49996 7.76912 1.49998 8.45134 1.5 9.24202ZM16.0607 18.3105C16.6464 17.7248 16.6464 16.775 16.0607 16.1892C15.4749 15.6034 14.5251 15.6034 13.9393 16.1892L10.1893 19.9392C9.60355 20.525 9.60355 21.4748 10.1893 22.0605L13.9393 25.8105C14.5251 26.3963 15.4749 26.3963 16.0607 25.8105C16.6464 25.2248 16.6464 24.275 16.0607 23.6892L13.3713 20.9999L16.0607 18.3105ZM22.0607 16.1892C21.4749 15.6034 20.5251 15.6034 19.9393 16.1892C19.3536 16.775 19.3536 17.7248 19.9393 18.3105L22.6287 20.9999L19.9393 23.6892C19.3536 24.275 19.3536 25.2248 19.9393 25.8105C20.5251 26.3963 21.4749 26.3963 22.0607 25.8105L25.8107 22.0605C26.3964 21.4748 26.3964 20.525 25.8107 19.9392L22.0607 16.1892Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="120"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-1.png"
                            className="absolute max-w-[345px] top-1/2 left-1/2 -translate-1/2"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            Search the Dev
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Enter a developer’s nickname. Auvia builds their
                            public profile, mapping traces of their on-chain and
                            social presence.
                        </span>
                    </div>
                </div>
                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="37"
                            height="36"
                            viewBox="0 0 37 36"
                            fill="none"
                        >
                            <path
                                d="M24.5666 2.46153C24.3438 1.88224 23.7873 1.5 23.1666 1.5C22.546 1.5 21.9894 1.88224 21.7666 2.46153L19.9987 7.05816C19.5481 8.22973 19.4065 8.56733 19.2128 8.83972C19.0184 9.11303 18.7797 9.35182 18.5063 9.54617C18.234 9.73985 17.8964 9.88144 16.7248 10.332L12.1282 12.1C11.5489 12.3228 11.1666 12.8793 11.1666 13.5C11.1666 14.1207 11.5489 14.6772 12.1282 14.9L16.7248 16.668C17.8964 17.1186 18.234 17.2602 18.5063 17.4538C18.7797 17.6482 19.0184 17.887 19.2128 18.1603C19.4065 18.4327 19.5481 18.7703 19.9987 19.9418L21.7666 24.5385C21.9894 25.1178 22.546 25.5 23.1666 25.5C23.7873 25.5 24.3438 25.1178 24.5666 24.5385L26.3346 19.9418C26.7852 18.7703 26.9268 18.4327 27.1205 18.1603C27.3148 17.887 27.5536 17.6482 27.8269 17.4538C28.0993 17.2602 28.4369 17.1186 29.6085 16.668L34.2051 14.9C34.7844 14.6772 35.1666 14.1207 35.1666 13.5C35.1666 12.8793 34.7844 12.3228 34.2051 12.1L29.6085 10.332C28.4369 9.88144 28.0993 9.73985 27.8269 9.54616C27.5536 9.35182 27.3148 9.11303 27.1205 8.83972C26.9268 8.56733 26.7852 8.22973 26.3346 7.05816L24.5666 2.46153Z"
                                fill="black"
                            />
                            <path
                                d="M11.7583 18.8292C11.5042 18.321 10.9848 18 10.4166 18C9.84847 18 9.32907 18.321 9.07498 18.8292L7.8983 21.1826C7.47457 22.03 7.34545 22.2739 7.18856 22.4774C7.0312 22.6816 6.84818 22.8646 6.64404 23.0219C6.4405 23.1788 6.19663 23.3079 5.34918 23.7317L2.99581 24.9084C2.48763 25.1624 2.16663 25.6818 2.16663 26.25C2.16663 26.8182 2.48763 27.3376 2.99581 27.5916L5.34918 28.7683C6.19663 29.1921 6.44051 29.3212 6.64404 29.4781C6.84819 29.6354 7.0312 29.8184 7.18856 30.0226C7.34545 30.2261 7.47457 30.47 7.8983 31.3174L9.07499 33.6708C9.32907 34.179 9.84847 34.5 10.4166 34.5C10.9848 34.5 11.5042 34.179 11.7583 33.6708L12.935 31.3174C13.3587 30.47 13.4878 30.2261 13.6447 30.0226C13.8021 29.8184 13.9851 29.6354 14.1892 29.4781C14.3927 29.3212 14.6366 29.1921 15.4841 28.7683L17.8374 27.5916C18.3456 27.3376 18.6666 26.8182 18.6666 26.25C18.6666 25.6818 18.3456 25.1624 17.8374 24.9084L15.4841 23.7317C14.6366 23.3079 14.3927 23.1788 14.1892 23.0219C13.9851 22.8646 13.8021 22.6816 13.6447 22.4774C13.4878 22.2739 13.3587 22.03 12.935 21.1826L11.7583 18.8292Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full overflow-hidden bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="130"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-2.png"
                            className="absolute max-w-[345px] top-1/2 min-w-[455px] left-1/2 -translate-1/2"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            AI Assessment
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Our AI agent studies behavior, language, and past
                            launches to define an initial trust baseline — a
                            first look at a Dev’s digital integrity.
                        </span>
                    </div>
                </div>

                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="200"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="37"
                            height="36"
                            viewBox="0 0 37 36"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M7.10178 2.25H19.1479C19.5265 2.24996 19.8952 2.24992 20.2074 2.27543C20.5503 2.30344 20.9549 2.36954 21.362 2.57699C21.9265 2.86461 22.3854 3.32355 22.6731 3.88804C22.8805 4.29517 22.9466 4.69977 22.9746 5.04266C23.0001 5.35489 23.0001 5.72357 23.0001 6.10213V8.58327L30.5926 8.58326C30.8849 8.58318 31.1979 8.5831 31.4603 8.60717C31.7312 8.63201 32.1928 8.6977 32.6222 9.00646C33.1358 9.37569 33.4702 9.94402 33.5436 10.5723C33.6049 11.0976 33.4381 11.533 33.3283 11.7819C33.2219 12.023 33.0698 12.2965 32.9278 12.552L30.7808 16.4166L32.9278 20.2812C33.0698 20.5367 33.2219 20.8102 33.3283 21.0513C33.4381 21.3002 33.6049 21.7356 33.5436 22.261C33.4702 22.8892 33.1358 23.4575 32.6222 23.8267C32.1928 24.1355 31.7312 24.2012 31.4603 24.226C31.1979 24.2501 30.885 24.25 30.5927 24.2499L19.1022 24.2499C18.7236 24.25 18.3549 24.25 18.0427 24.2245C17.6998 24.1965 17.2952 24.1304 16.8881 23.923C16.3236 23.6353 15.8646 23.1764 15.577 22.6119C15.3696 22.2048 15.3035 21.8002 15.2755 21.4573C15.25 21.145 15.25 20.7764 15.25 20.3978L15.25 17.9167L9.17122 17.9167L12.6636 31.8861C12.8645 32.6898 12.3759 33.5042 11.5722 33.7052C10.7685 33.9061 9.95409 33.4174 9.75316 32.6138L3.36023 7.04214C3.24474 6.58042 3.13542 6.14337 3.07684 5.77268C3.01423 5.37654 2.97758 4.88412 3.13828 4.36417C3.35513 3.66251 3.82183 3.06478 4.44994 2.68421C4.91539 2.40221 5.40199 2.31833 5.80149 2.28298C6.17532 2.24991 6.62584 2.24995 7.10178 2.25Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full overflow-hidden bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="140"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-3.svg"
                            className="absolute max-w-[345px] top-[-7px] min-w-[608px] left-[-66px]"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            Community Reports
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Users submit evidence — from clean launches to
                            suspicious activity — each reviewed by moderators.
                            Every signal shapes the collective trust.
                        </span>
                    </div>
                </div>

                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="300"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="36"
                            height="36"
                            viewBox="0 0 36 36"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9.75 6.75C9.75 3.85051 12.1005 1.5 15 1.5C17.8995 1.5 20.25 3.85051 20.25 6.75V7.5L20.3014 7.5C21.3061 7.49999 22.1354 7.49998 22.8143 7.5463C23.5182 7.59433 24.1694 7.69713 24.7961 7.95672C26.2663 8.56569 27.4343 9.73373 28.0433 11.2039C28.3029 11.8306 28.4057 12.4818 28.4537 13.1857C28.4756 13.5061 28.4871 13.86 28.4932 14.25H29.25C32.1495 14.25 34.5 16.6005 34.5 19.5C34.5 22.3995 32.1495 24.75 29.25 24.75H28.5V25.862C28.5 27.0694 28.5 28.066 28.4337 28.8777C28.3648 29.7209 28.217 30.4959 27.846 31.2239C27.2708 32.3529 26.3529 33.2708 25.2239 33.846C24.4959 34.217 23.7209 34.3648 22.8777 34.4337C22.066 34.5 21.0694 34.5 19.862 34.5H18.75C17.9216 34.5 17.25 33.8284 17.25 33V30.375C17.25 29.3395 16.4105 28.5 15.375 28.5C14.3395 28.5 13.5 29.3395 13.5 30.375V33C13.5 33.8284 12.8284 34.5 12 34.5H10.138C8.93058 34.5 7.93405 34.5 7.12226 34.4337C6.27912 34.3648 5.50406 34.217 4.77606 33.846C3.64709 33.2708 2.7292 32.3529 2.15396 31.2239C1.78303 30.4959 1.63518 29.7209 1.56629 28.8777C1.49997 28.0659 1.49998 27.0694 1.5 25.8619L1.5 23.25C1.5 22.4216 2.17157 21.75 3 21.75H5.25C6.49264 21.75 7.5 20.7426 7.5 19.5C7.5 18.2574 6.49264 17.25 5.25 17.25H3C2.17157 17.25 1.5 16.5784 1.5 15.75L1.5 15.6986C1.49999 14.6939 1.49998 13.8646 1.5463 13.1857C1.59433 12.4818 1.69713 11.8306 1.95672 11.2039C2.56569 9.73373 3.73373 8.56569 5.2039 7.95672C5.83062 7.69713 6.48177 7.59433 7.18569 7.5463C7.8646 7.49998 8.69391 7.49999 9.69859 7.5L9.75 7.5L9.75 6.75Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full overflow-hidden bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="150"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-4.svg"
                            className="absolute min-w-[440px] left-1/2 -translate-x-1/2 top-[4px]"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            Trust Rating
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Each verified report updates the developer’s rating
                            in real time. The system evolves constantly,
                            reflecting the pulse of the ecosystem.
                        </span>
                    </div>
                </div>

                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="400"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="37"
                            height="36"
                            viewBox="0 0 37 36"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M18.2376 1.6324C18.5222 1.59128 18.8112 1.59128 19.0957 1.6324C19.4237 1.67979 19.7288 1.79507 19.9711 1.88661L20.036 1.91108L28.2747 5.00036C29.2014 5.34634 30.0152 5.65017 30.6419 6.2025C31.1902 6.68569 31.6125 7.29513 31.8724 7.97815C32.1695 8.75891 32.1683 9.62759 32.1669 10.6167L32.1667 17.9996C32.1667 22.2395 29.8607 25.7744 27.3681 28.3712C24.8587 30.9854 21.9877 32.8318 20.4695 33.7175L20.408 33.7535C20.131 33.9162 19.7714 34.1274 19.2957 34.2294C18.9065 34.3129 18.4268 34.3129 18.0376 34.2294C17.5619 34.1274 17.2023 33.9162 16.9253 33.7535L16.8638 33.7175C15.3457 32.8318 12.4746 30.9854 9.96525 28.3712C7.47259 25.7744 5.16666 22.2395 5.16666 17.9996L5.16646 10.6168C5.16502 9.62759 5.16377 8.75891 5.46087 7.97815C5.72077 7.29513 6.14312 6.68569 6.69139 6.2025C7.31812 5.65017 8.13193 5.34634 9.05862 5.00036L17.2973 1.91108L17.3622 1.88661C17.6045 1.79507 17.9097 1.67979 18.2376 1.6324ZM24.9773 14.5604C25.5631 13.9746 25.5631 13.0249 24.9773 12.4391C24.3915 11.8533 23.4418 11.8533 22.856 12.4391L17.1666 18.1284L15.2273 16.1891C14.6415 15.6033 13.6918 15.6033 13.106 16.1891C12.5202 16.7749 12.5202 17.7246 13.106 18.3104L16.106 21.3104C16.6918 21.8962 17.6415 21.8962 18.2273 21.3104L24.9773 14.5604Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full overflow-hidden bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="160"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-5.png"
                            className="absolute max-w-[455px] left-[24px] top-[-64px]"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            Collective Proof
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Every verified report adds another pixel to the
                            bigger picture — a transparent record of Dev
                            behavior built by the community, visible to
                            everyone.
                        </span>
                    </div>
                </div>

                <div
                    className="flex w-full max-w-[472px] bg-white rounded-b-2xl border border-black/4 p-8 flex-col gap-3.5"
                    data-aos="fade-left"
                    data-aos-duration="800"
                    data-aos-delay="500"
                >
                    <div className="flex p-2.5 rounded-lg border w-max border-black/8">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="37"
                            height="36"
                            viewBox="0 0 37 36"
                            fill="none"
                        >
                            <path
                                d="M15.3334 18C15.3334 16.3431 16.6765 15 18.3334 15C19.9902 15 21.3334 16.3431 21.3334 18C21.3334 19.6569 19.9902 21 18.3334 21C16.6765 21 15.3334 19.6569 15.3334 18Z"
                                fill="black"
                            />
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M18.3334 6C14.0409 6 10.5414 7.89708 7.94849 10.0611C5.35911 12.2223 3.58382 14.7214 2.6947 16.1293L2.65857 16.1862C2.48214 16.464 2.25307 16.8245 2.13726 17.3298C2.04376 17.7377 2.04376 18.2623 2.13726 18.6702C2.25307 19.1755 2.48214 19.536 2.65857 19.8137L2.6947 19.8707C3.58382 21.2786 5.35912 23.7777 7.94849 25.9389C10.5414 28.1029 14.0409 30 18.3334 30C22.6259 30 26.1254 28.1029 28.7183 25.9389C31.3076 23.7777 33.0829 21.2786 33.972 19.8707L34.0082 19.8138C34.1846 19.5361 34.4137 19.1755 34.5295 18.6702C34.623 18.2623 34.623 17.7377 34.5295 17.3298C34.4137 16.8245 34.1846 16.4639 34.0082 16.1862L33.972 16.1293C33.0829 14.7214 31.3076 12.2223 28.7182 10.0611C26.1254 7.89708 22.6259 6 18.3334 6ZM18.3334 12C15.0197 12 12.3334 14.6863 12.3334 18C12.3334 21.3137 15.0197 24 18.3334 24C21.6471 24 24.3334 21.3137 24.3334 18C24.3334 14.6863 21.6471 12 18.3334 12Z"
                                fill="black"
                            />
                        </svg>
                    </div>
                    <div
                        className="flex min-h-[216px] w-full overflow-hidden bg-white border border-black/4 rounded-lg relative"
                        data-aos="zoom-in"
                        data-aos-delay="170"
                        data-aos-duration="900"
                    >
                        <img
                            src="/img/how-it-works-6.svg"
                            className="absolute max-w-[414px] right-[-6px] top-[-19px]"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col gap-3.5">
                        <span className="text-black text-2xl leading-[100%] font-medium">
                            Act Smarter
                        </span>
                        <span className="text-lg leading-[130%] text-black/50">
                            Before entering a project, check its Dev profile.
                            See the story behind every launch, understand the
                            risks, and trade with clarity — not emotion.
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
