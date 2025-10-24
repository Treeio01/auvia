import {useEffect, useRef} from "react";

export default function ModalLayout({children, isOpen, onClose, title, className=""}) {
    const panelRef = useRef(null);

    // ESC to close
    useEffect(() => {
        const onKey = (e) => (e.key === "Escape" && isOpen) && onClose?.();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, onClose]);

    const backdropClasses =
        "fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 " +
        (isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none");

    const panelClasses =
        "fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(980px,92vw)] p-8 bg-white rounded-2xl flex flex-col shadow-xl " +
        "transition-all duration-200 ease-out " +
        (isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none") +
        (className ? ` ${className}` : "");

    return (
        <>
            <div className={backdropClasses} onClick={onClose} />
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-hidden={!isOpen}
                className={panelClasses}
                onClick={(e) => e.stopPropagation()}
            >

                {children}
            </div>
        </>
    );
}
