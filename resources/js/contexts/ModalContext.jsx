import { createContext, useContext, useMemo, useState } from "react";

const ModalContext = createContext({
    isAddOpen: false,
    isInfoOpen: false,
    selectedReport: null,
    openAdd: () => {},
    closeAdd: () => {},
    openInfo: (_report) => {},
    closeInfo: () => {},
});

export function ModalProvider({ children }) {
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);

    const value = useMemo(() => ({
        isAddOpen,
        isInfoOpen,
        selectedReport,
        openAdd:  () => setIsAddOpen(true),
        closeAdd: () => setIsAddOpen(false),
        openInfo: (report) => { setSelectedReport(report); setIsInfoOpen(true); },
        closeInfo: () => setIsInfoOpen(false),
    }), [isAddOpen, isInfoOpen, selectedReport]);

    return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export const useModals = () => useContext(ModalContext);
