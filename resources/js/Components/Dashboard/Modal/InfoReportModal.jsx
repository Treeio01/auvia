import ModalLayout from "@/Components/Dashboard/ui/ModalLayout.jsx";
export default function InfoReportModal({isOpen, onClose, report}) {
    console.log(report)
    if (!report) return null;
    return (
        <>
            <ModalLayout isOpen={isOpen} onClose={onClose} className="max-w-[912px] gap-6 items-center">
                <div className="flex gap-3 py-[7px] items-center">
                    <img src="/img/avatar-dev.png" className="max-w-[48px]" alt=""/>
                    <span className="text-lg font-medium leading-[100%] text-black">
                        {report.developer.nickname}
                    </span>
                </div>
                <div className="flex justify-between items-center w-full">
                    <span className="font-medium text-lg text-black/30 leading-[100%] tracking-[-0.04em]">
                        Verified on
                    </span>
                    <span className="text-lg leading-[130%] tracking-[-0.04em] text-black/30">
                        {report.created_at}
                    </span>
                </div>
                <div className="flex min-h-[1px] w-full bg-black/12"></div>
                <div className="flex justify-between items-center w-full">
                    <span className="font-medium text-lg text-black/30 leading-[100%] tracking-[-0.04em]">
                        Submitted on
                    </span>
                    <span className="text-lg leading-[130%] tracking-[-0.04em] text-black/30">
                       {report.created_at}
                    </span>
                </div>
                <div className="flex min-h-[1px] w-full bg-black/12"></div>
                <div className="flex flex-col gap-3 w-full">
                   <span className="font-medium text-lg text-black/30 leading-[100%] tracking-[-0.04em]">
                       User Report
                    </span>
                    <span className="text-lg leading-[150%] tracking-[-0.04em] text-black">
                       {report.desc}
                    </span>
                </div>
            </ModalLayout>
        </>
    )
}
