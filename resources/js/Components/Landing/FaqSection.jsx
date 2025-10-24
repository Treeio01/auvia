
import { useState } from "react";

const faqQuestions = [
    {
        question: "What is Auvia?",
        answer:
            "Auvia is a platform that analyzes and visualizes developer reputation on Solana through AI insights and community reports.",
    },
    {
        question: "How is a Dev’s rating calculated?",
        answer:
            "Each profile combines AI evaluation with community feedback. Verified reports and user votes directly shape a Dev’s rating.",
    },
    {
        question: "Can anyone submit a report?",
        answer:
            "Yes. Any registered user can submit a report about a developer, describing what happened and attaching on-chain or social evidence.",
    },
    {
        question: "What happens after I submit a report?",
        answer:
            "Reports appear instantly with a Pending Verification status. After moderator review, they become Verified or Rejected and may affect the Dev’s rating.",
    },
    {
        question: "What is the reputation of reporters?",
        answer:
            "Every user has a reputation level that grows when their reports are verified or rated helpful. Higher reputation increases their influence within the system.",
    },
    {
        question: "How does Auvia reward activity?",
        answer:
            "Top contributors are recognized daily for verified and high-quality input, shaping a transparent, data-driven culture of accountability.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleIndex = (idx) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <section
            id="faq"
            className="flex flex-col gap-8 mt-[72px] items-center w-full max-w-[1440px]"
        >
            <div className="flex flex-col gap-4 items-center max-w-[835px] w-full">
                <span className="text-secondary text-[32px] leading-[100%] font-semibold">FAQ</span>
                <span className="text-lg leading-[150%] text-center font-medium text-black/50">
                    Each question explains how Auvia builds transparency through reputation, verification, and community input.
                </span>
            </div>
            <div className="flex flex-col gap-4 items-center w-full max-w-[980px]">
                {faqQuestions.map((item, idx) => (
                    <div
                        key={item.question}
                        className="faq-item flex flex-col gap-3 p-6 bg-white justify-between w-full border border-black/4 rounded-2xl cursor-pointer transition-all duration-300"
                        data-aos="fade-up"
                        data-aos-delay={100 + idx * 60}
                        onClick={() => toggleIndex(idx)}
                    >
                        <div className="flex items-center justify-between w-full">
                            <span className="text-black text-lg font-medium leading-[110%] tracking-[-0.04em]">
                                {item.question}
                            </span>
                            <svg
                                width="24"
                                height="24"
                                className={`faq-arrow transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M12.0001 21.5232C6.69821 21.5232 2.4001 17.2252 2.4001 11.9232C2.4001 6.62131 6.69821 2.32324 12.0001 2.32324C17.302 2.32324 21.6001 6.62131 21.6001 11.9232C21.6001 17.2252 17.302 21.5232 12.0001 21.5232Z"
                                    stroke="black"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M8.16009 10.5503L10.9153 13.4879C11.0537 13.6375 11.2215 13.7565 11.4082 13.8381C11.5949 13.9197 11.7964 13.9618 12.0001 13.9618C12.2038 13.9618 12.4053 13.9197 12.592 13.8381C12.7786 13.7565 12.9465 13.6375 13.0849 13.4879L15.8401 10.5503"
                                    stroke="black"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        {openIndex === idx && (
                            <div className="faq-answer">
                                <div className="h-[1px] w-full bg-black/4 mb-[12px]"></div>
                                <div className="flex p-2 gap-2.5 items-center">
                                    <div className="flex min-h-[16px] max-h-[16px] min-w-[2px] bg-green rounded-full"></div>
                                    <span className="text-black/70 leading-[110%] tracking-[-0.04em] text-lg">
                                        {item.answer}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

