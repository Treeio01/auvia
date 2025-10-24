import DashboardLayout from "@/Layouts/DashboardLayout.jsx";
import Table from "@/Components/Dashboard/ui/Table/Table.jsx";
import {Head, usePage} from "@inertiajs/react";
import Button from "@/Components/Dashboard/ui/Button.jsx";
import { useModals } from "@/contexts/ModalContext.jsx";

export default function Developer() {

    const {props} = usePage();

    const { openAdd } = useModals();
    console.log(props)
    return (
        <DashboardLayout>
            <Head title="Developer"/>
            <div className="flex flex-col w-full gap-4">
                <span className="text-black text-2xl font-semibold leading-[100%]">
                    Developer profile
                </span>
                <div className="flex w-full gap-3 items-center">
                    <img src="/img/avatar-dev.png" className="max-w-[48px]" alt=""/>
                    <span className="text-lg leading-[100%] text-black font-medium">
                        {props.developer.nickname}
                    </span>
                </div>
                <div className="flex w-full bg-green/12 border border-green rounded-2xl p-8 flex-col gap-4">
                    <span className="text-black font-semibold text-xl leading-[100%]">
                        Ai about dev:
                    </span>
                  <span
  className="text-lg font-medium leading-[150%] text-black whitespace-pre-wrap break-words"
  dangerouslySetInnerHTML={{
    __html: String(props.developer?.ai_desc || "")
      // жирный текст: **текст** или ***текст***
      .replace(/\*\*\*(.*?)\*\*\*/g, "<b>$1</b>")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      // решетки: ###текст
      .replace(/###(.*?)(\n|$)/g, "<b>$1</b>$2>")
      // экранируем спецсимволы, если они вне html
      .replace(/\n/g, "<br/>"),
  }}
></span>


                </div>
            </div>
            <Table reports={props.reports} isReporter={true} isDeveloper={false}></Table>
            <Button text={"Add report"} clickHandler={openAdd}></Button>
        </DashboardLayout>
    )
}
