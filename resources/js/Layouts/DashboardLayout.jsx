import Header from "@/Components/Dashboard/ui/Header.jsx";
import { usePage } from "@inertiajs/react";
import AddReportModal from "@/Components/Dashboard/Modal/AddReportModal.jsx";
import InfoReportModal from "@/Components/Dashboard/Modal/InfoReportModal.jsx";
import { useModals } from "@/contexts/ModalContext.jsx";
import { AnimatePresence, motion } from "framer-motion";

export default function DashboardLayout({ children }) {
    const { props, url } = usePage();
    const user = props?.auth?.user ?? null;
    const { isAddOpen, isInfoOpen, closeAdd, closeInfo, selectedReport } =
        useModals();

    return (
        <div className="flex flex-col items-center w-full gap-3 p-12 bg-[#F8F8F8] min-h-screen">
            <Header user={user} url={url} />
            <div className="flex w-full min-h-[1px] bg-green"></div>
            <AnimatePresence mode="wait">
                <motion.main
                    key={url} // ключ меняется при смене страницы — триггерит анимацию
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="w-full gap-3 flex flex-col"
                >
                    {children}
                </motion.main>
            </AnimatePresence>
            <AddReportModal isOpen={isAddOpen} onClose={closeAdd} />
            <InfoReportModal
                isOpen={isInfoOpen}
                onClose={closeInfo}
                report={selectedReport}
            />
        </div>
    );
}
