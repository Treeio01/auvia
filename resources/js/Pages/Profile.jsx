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
                    Your profile
                </span>
                <div className="flex gap-3 items-center">
                    <span className="text-black text-lg font-medium leading-[100%]">
                        Hi!
                    </span>
                    <img src="/img/avatar.png" className="max-w-[48px]" alt="" />
                    <span className="text-lg leading-[100%] ">
                        {props.auth.user.address}
                    </span>
                </div>
            </div>
            <Table reports={props.reports} isReporter={true} isDeveloper={true}></Table>
        </DashboardLayout>
    )
}
