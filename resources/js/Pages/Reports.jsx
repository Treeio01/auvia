import DashboardLayout from "@/Layouts/DashboardLayout.jsx";
import Table from "@/Components/Dashboard/ui/Table/Table.jsx";
import {Head, usePage} from "@inertiajs/react";

export default function Reports() {

    const { props } = usePage();


    return (
        <DashboardLayout>
            <Head title="Reports"/>
            <Table reports={props.reports} isReporter={true} isDeveloper={true}></Table>
        </DashboardLayout>
    )
}
