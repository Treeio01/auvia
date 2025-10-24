import ModalLayout from "@/Components/Dashboard/ui/ModalLayout.jsx";
import {useForm} from "@inertiajs/react";
import Button from "@/Components/Dashboard/ui/Button.jsx";

export default function AddReportModal({isOpen, onClose}) {
    const form = useForm({nickname: "", ca: "", min_desc: "", desc: ""});
    const addReport = (e) => {
        e.preventDefault();

        form.post(route ? route("reports.store") : "/reports", {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onClose?.();
            },
        });
    };


    return (
        <>
            <ModalLayout isOpen={isOpen} onClose={onClose} className="max-w-[980px] gap-4.5">
                <div className="flex gap-4.5 items-center">
                    <div className="flex w-full flex-col gap-3">
                        <label htmlFor="nickname" className="text-sm font-medium tracking-[-0.04em] text-black/30">
                            Enter Dev’s X nickname
                        </label>
                        <input id="nickname" placeholder="Nickname" name="nickname" type="text"
                               value={form.data.nickname} onChange={(e) => form.setData("nickname", e.target.value)}
                               className="py-4.5 px-4 rounded-xl focus:border-[#7B75ED] focus:border-2  transition-colors ease-in-out duration-300 outline-none bg-[#DDDDDD]/4 border border-black/8 text-black text-lg leading-[100%] tracking-[-0.04em]"/>
                        {form.errors.nickname && <p className="text-sm text-red-500">{form.errors.nickname}</p>}
                    </div>
                    <div className="flex w-full flex-col gap-3">
                        <label htmlFor="ca" className="text-sm font-medium tracking-[-0.04em] text-black/30">
                            Contract address
                        </label>
                        <input id="ca" placeholder="Contract address" name="ca" type="text"
                               value={form.data.ca} onChange={(e) => form.setData("ca", e.target.value)}
                               className="py-4.5 px-4 rounded-xl focus:border-[#7B75ED] focus:border-2  transition-colors ease-in-out duration-300 outline-none bg-[#DDDDDD]/4 border border-black/8 text-black text-lg leading-[100%] tracking-[-0.04em]"/>
                        {form.errors.ca && <p className="text-sm text-red-500">{form.errors.ca}</p>}
                    </div>
                </div>
                <div className="flex w-full flex-col gap-3">
                    <label htmlFor="min_desc" className="text-sm font-medium tracking-[-0.04em] text-black/30">
                        Brief summary
                    </label>
                    <input id="min_desc" placeholder="Brief summary" name="min_desc" type="text"
                           value={form.data.min_desc} onChange={(e) => form.setData("min_desc", e.target.value)}
                           className="py-4.5 px-4 rounded-xl focus:border-[#7B75ED] focus:border-2  transition-colors ease-in-out duration-300 outline-none bg-[#DDDDDD]/4 border border-black/8 text-black text-lg leading-[100%] tracking-[-0.04em]"/>
                    {form.errors.min_desc && <p className="text-sm text-red-500">{form.errors.min_desc}</p>}

                </div>
                <div className="flex w-full flex-col gap-3">
                    <label htmlFor="desc" className="text-sm font-medium tracking-[-0.04em] text-black/30">
                        Describe what happened or why you’re reporting this dev
                    </label>
                    <textarea id="desc" placeholder="Describe" name="desc"
                              value={form.data.desc} onChange={(e) => form.setData("desc", e.target.value)}
                              className="py-4.5 px-4 rounded-xl focus:border-[#7B75ED] focus:border-2  transition-colors ease-in-out duration-300 outline-none bg-[#DDDDDD]/4 border border-black/8 text-black text-lg leading-[100%] tracking-[-0.04em]"/>
                    {form.errors.desc && <p className="text-sm text-red-500">{form.errors.desc}</p>}

                </div>
                <Button text={"Send report"} clickHandler={addReport} disabled={form.processing}></Button>
            </ModalLayout>
        </>
    )
}
