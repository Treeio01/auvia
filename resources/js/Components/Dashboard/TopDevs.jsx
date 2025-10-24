import Button from "./ui/Button";
import {useModals} from "@/contexts/ModalContext.jsx";
const topDevs = [
    {
        nickname: "nahknoya",
        avatar: "/img/avatar-devs-1.png",
    },
    {
        nickname: "moonsaint__",
        avatar: "/img/moonsaint__.jpg",
    },
    {
        nickname: "thefud_",
        avatar: "/img/thefud_.jpg",
    },
];

export default function TopDevs() {

    const {openAdd} = useModals();

    return (
        <>
            <div className="flex flex-col gap-4 w-full">
                <span className="text-black text-2xl font-semibold leading-[100%]">
                    Top Devs
                </span>
                <div className="flex w-full flex-col bg-white p-8 rounded-2xl border border-black/6 gap-4">
                    <div className="flex w-full gap-4 justify-center flex-wrap">
                        {topDevs.map((item, idx) => (
                            <div key={idx} className="flex w-full flex-col gap-4 max-w-[576px]">
                                <div className="flex bg-black py-[83px] px-8 rounded-xl justify-between items-center">
                                    <span className="text-white leading-[100%] font-medium text-[32px]">
                                        {item.nickname}
                                    </span>
                                    <img
                                        src={item.avatar}
                                        className="max-w-[48px]"
                                        alt=""
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-medium text-black/50 leading-[100%]">
                                        Status
                                    </span>
                                    <div className="flex py-1.5 px-4 rounded-full bg-green/12">
                                        <span className="text-green text-lg leading-[100%]">
                                            Verifed
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button text={"Add new report"} clickHandler={openAdd}></Button>
                </div>
            </div>
        </>
    );
}
