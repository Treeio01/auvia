export default function Banner() {
    return (
        <>
            <div className="flex overflow-hidden relative w-full bg-white border border-black/6 py-[70px] px-[32px] rounded-2xl">
                <span className="text-black z-50 text-[32px] leading-[100%] font-medium">
                    Build trust across Solana. <br /> Earn rewards for verified
                    insight.
                </span>
                <img
                    src="/img/dashboard-block.svg"
                    className="absolute min-w-[1984px] top-[-209px] right-[-412px]"
                    alt=""
                />
            </div>
        </>
    );
}
