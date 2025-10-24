export default function Button({ text, clickHandler, disabled }) {
    return (
        <>
            <button
                onClick={clickHandler} disabled={disabled}
                className="w-full py-3.5 px-6 rounded-lg bg-black hover:bg-black/85 transition-colors ease-in-out duration-300 shadow-[0_4px_8px_0_rgba(0,0,0,0.30)]"
            >
                <span className="text-white text-lg font-medium leading-[100%]">
                    {text}
                </span>
            </button>
        </>
    );
}
