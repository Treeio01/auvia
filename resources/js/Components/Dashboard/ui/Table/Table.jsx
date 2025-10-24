import TableElement from "@/Components/Dashboard/ui/Table/TableElement.jsx";
import {useModals} from "@/contexts/ModalContext.jsx";

export default function Table({reports, isReporter, isDeveloper}) {

    const {openInfo} = useModals();

    return (
        <div className="flex w-full items-center flex-col gap-0.5">
            <div
                className="flex items-center justify-between w-full bg-white py-3 px-6 rounded-lg border border-black/2">
                <div className="flex w-full max-w-[86px] items-center">
                        <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            NUMBER
                        </span>
                </div>
                {isReporter && <div className="flex w-full max-w-[312px] gap-2.5 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" viewBox="0 0 33 32" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd"
                              d="M10 12.6666C10 8.98469 12.9848 5.99992 16.6667 5.99992C20.3486 5.99992 23.3333 8.98469 23.3333 12.6666C23.3333 16.3485 20.3486 19.3333 16.6667 19.3333C12.9848 19.3333 10 16.3485 10 12.6666Z"
                              fill="black" fillOpacity="0.3"/>
                        <path fillRule="evenodd" clipRule="evenodd"
                              d="M16.6667 1.33325C8.56649 1.33325 2 7.89974 2 15.9999C2 24.1001 8.56649 30.6666 16.6667 30.6666C24.7668 30.6666 31.3333 24.1001 31.3333 15.9999C31.3333 7.89974 24.7668 1.33325 16.6667 1.33325ZM4.66667 15.9999C4.66667 9.3725 10.0392 3.99992 16.6667 3.99992C23.2941 3.99992 28.6667 9.3725 28.6667 15.9999C28.6667 18.9614 27.5939 21.6723 25.8157 23.7652C24.5942 22.2817 22.7419 21.3333 20.6667 21.3333H12.6667C10.5916 21.3333 8.73919 22.2818 7.51766 23.7653C5.73947 21.6724 4.66667 18.9614 4.66667 15.9999Z"
                              fill="black" fillOpacity="0.3"/>
                    </svg>
                    <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            REPORTER
                        </span>
                </div>}
                {isDeveloper && <div className="flex w-full max-w-[312px] gap-2.5 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" viewBox="0 0 33 32" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd"
                              d="M10 12.6666C10 8.98469 12.9848 5.99992 16.6667 5.99992C20.3486 5.99992 23.3333 8.98469 23.3333 12.6666C23.3333 16.3485 20.3486 19.3333 16.6667 19.3333C12.9848 19.3333 10 16.3485 10 12.6666Z"
                              fill="black" fillOpacity="0.3"/>
                        <path fillRule="evenodd" clipRule="evenodd"
                              d="M16.6667 1.33325C8.56649 1.33325 2 7.89974 2 15.9999C2 24.1001 8.56649 30.6666 16.6667 30.6666C24.7668 30.6666 31.3333 24.1001 31.3333 15.9999C31.3333 7.89974 24.7668 1.33325 16.6667 1.33325ZM4.66667 15.9999C4.66667 9.3725 10.0392 3.99992 16.6667 3.99992C23.2941 3.99992 28.6667 9.3725 28.6667 15.9999C28.6667 18.9614 27.5939 21.6723 25.8157 23.7652C24.5942 22.2817 22.7419 21.3333 20.6667 21.3333H12.6667C10.5916 21.3333 8.73919 22.2818 7.51766 23.7653C5.73947 21.6724 4.66667 18.9614 4.66667 15.9999Z"
                              fill="black" fillOpacity="0.3"/>
                    </svg>
                    <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            Developer
                        </span>
                </div>}
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">

                        <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            LEVEL
                        </span>
                </div>
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">

                        <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            STATUS
                        </span>
                </div>
                <div className="flex w-full max-w-[312px] gap-2.5 items-center">

                        <span className="text-black/30 uppercase text-lg font-medium leading-[100%] tracking-[-0.04em]">
                            DATE
                        </span>
                </div>
                <div className="flex w-full max-w-[24px] gap-2.5 items-center">

                </div>
            </div>

            {reports.map((index, idx) => (
                <TableElement isReporter={isReporter} isDeveloper={isDeveloper} clickHandler={() => openInfo(index)} key={idx} element={index} id={idx}></TableElement>
            ))}

        </div>
    )
}
