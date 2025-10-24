import {Link} from "@inertiajs/react";

export default function TableElement({id, element, clickHandler, isReporter, isDeveloper}) {
    return (
        <>
            <div
                className="flex items-center justify-between w-full bg-white py-3 px-6 rounded-lg border border-black/2">
                <div className="flex w-full max-w-[86px] items-center">
                        <span className="text-black uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                           #{id + 1}
                        </span>
                </div>
                {isReporter && <div className="flex w-full max-w-[312px] gap-2.5 items-center">
                    <img src="/img/reporter-avatar.png" className="max-w-[48px]" alt=""/>
                    <span
                        className="text-black max-w-[107px] overflow-hidden text-ellipsis text-lg font-medium leading-[100%] tracking-[-0.04em]">
                           {element.user.address}
                        </span>
                </div>}
                {isDeveloper && <div className="flex w-full max-w-[312px] items-center">
                    <Link
                        className="flex gap-2.5 items-center"
                        href={route('developer.profile', {developer: element.developer.nickname})}
                    >
                        <img src="/img/avatar-dev.png" className="max-w-[48px]" alt=""/>
                        <span
                            className="text-black max-w-[207px] overflow-hidden text-ellipsis text-lg font-medium leading-[100%] tracking-[-0.04em]">
    {element.developer.nickname}
  </span>
                    </Link>

                </div>}
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">
                        <span className="text-green  text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            Beginner
                        </span>
                </div>
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">

                        <span className="text-[#DEAA10] text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            Pending
                        </span>
                </div>
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">

                        <span className="text-black text-lg font-medium leading-[100%] tracking-[-0.04em]">
                              {element.created_at}
                        </span>
                </div>
                <div className="flex w-full max-w-[24px] gap-2.5 items-center">
                    <button onClick={clickHandler}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd"
                                  d="M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM12 7C11.4477 7 11 7.44772 11 8C11 8.55228 11.4477 9 12 9H12.01C12.5623 9 13.01 8.55228 13.01 8C13.01 7.44772 12.5623 7 12.01 7H12ZM13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12V16C11 16.5523 11.4477 17 12 17C12.5523 17 13 16.5523 13 16V12Z"
                                  fill="black" fillOpacity="0.7"/>
                        </svg>
                    </button>
                </div>
            </div>
        </>
    )
}
