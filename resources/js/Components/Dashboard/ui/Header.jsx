import { Link, router } from "@inertiajs/react";
import {useState} from "react";
export default function Header({ user, url }) {
    const [q, setQ] = useState("");

    const goProfile = () => {
        const nick = q.trim().replace(/^@/, ""); // уберём @, если ввели
        if (!nick) return;


        router.get(`/developer/${encodeURIComponent(nick)}`, {}, {
            preserveScroll: true,
            onError: (errors) => {

            },
        });
    };

    const onKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            goProfile();
        }
    };
    return (
        <>
            <header className="flex w-full items-center justify-between">
                <div className="flex min-w-[212px]">
                    <h1 className="text-secondary text-[32px] font-bold leading-[100%]">
                        AUVIA
                    </h1>
                </div>
                <div className="flex items-center gap-6 w-full max-w-[819px]">
                    <div className="flex w-full max-w-[512px] p-4 rounded-lg bg-black/2 border border-black/6 items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="25"
                            height="24"
                            viewBox="0 0 25 24"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M18.4697 17.9697C18.7626 17.6768 19.2374 17.6768 19.5303 17.9697L22.0303 20.4697C22.3232 20.7626 22.3232 21.2374 22.0303 21.5303C21.7374 21.8232 21.2626 21.8232 20.9697 21.5303L18.4697 19.0303C18.1768 18.7374 18.1768 18.2626 18.4697 17.9697Z"
                                fill="black"
                            />
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M11.5529 18.6058C15.7243 18.6058 19.1058 15.2243 19.1058 11.0529C19.1058 6.88155 15.7243 3.5 11.5529 3.5C7.38155 3.5 4 6.88155 4 11.0529C4 15.2243 7.38155 18.6058 11.5529 18.6058ZM11.5529 20.1058C16.5527 20.1058 20.6058 16.0527 20.6058 11.0529C20.6058 6.05312 16.5527 2 11.5529 2C6.55312 2 2.5 6.05312 2.5 11.0529C2.5 16.0527 6.55312 20.1058 11.5529 20.1058Z"
                                fill="black"
                            />
                        </svg>
                        <input
                            type="text"
                            placeholder="Enter X nickname (no @)"
                            className="w-full outline-none font-Roboto leading-[130%] tracking-[-0.04em] text-black"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            onKeyDown={onKeyDown}
                        />
                    </div>
                    <ul className="flex gap-6 items-center">
                        <li>
                            <Link
                                href="/dashboard"
                                className={`header__link ${
                                    url === "/dashboard" ? "active" : ""
                                }`}
                            >
                                Dashboard
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/reports"
                                className={`header__link ${
                                    url === "/reports" ? "active" : ""
                                }`}
                            >
                                Reports Feed
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/profile"
                                className={`header__link ${
                                    url === "/profile" ? "active" : ""
                                }`}
                            >
                                Profile
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="flex gap-3 items-center">
                    <span className="text-black text-lg font-medium leading-[100%]">
                        Hi!
                    </span>
                    <img src="/img/avatar.png" className="max-w-[48px]" alt="" />
                    <span className="text-lg leading-[100%] max-w-[107px] overflow-hidden overflow-ellipsis">
                        {user.address}
                    </span>
                </div>
            </header>
        </>
    );
}
