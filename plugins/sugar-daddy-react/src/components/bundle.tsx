interface BundleProps {
    selected: boolean;
    mostPopular: boolean;
    setSelected: () => void;
}
function Bundle({
    selected,
    setSelected,
    mostPopular
}: BundleProps): JSX.Element {

    const selectBundle = () => {
        if (selected) return;
        setSelected();
    }

    return (
        <div onClick={() => selectBundle()} className={`relative ${selected ? "border-2 border-orange-400 bg-orange-50" : "border border-slate-300"} rounded-lg p-4 mb-10`}>
            <div className="flex cursor-pointer items-center justify-between mb-2">
                <div className="flex items-center">
                    <input
                        type="radio"
                        checked={selected}
                        className="mr-2 cursor-pointer shrink-0 mt-0.5 border-gray-200 rounded-full accent-orange-600 focus:ring-orange-300 checked:border-orange-300 disabled:opacity-50 disabled:pointer-events-none"
                    />
                    <p className="text-[14px] font-bold font-sans text-gray-700">
                        Buy 3 get 20% off
                    </p>
                </div>
                {mostPopular && <span className="text-[12px] bg-orange-400 right-[11px] top-[0] absolute text-white px-3 py-1 rounded-t-[0px] rounded-2xl">
                    Most Popular
                </span>}
            </div>
            <p className={`cursor-pointer text-[12px] text-gray-500 ${!selected && "mb-4"}`}>
                <span className="text-red-500 font-semibold">Rs. 117.60</span>{" "}
                <span className="line-through text-gray-400">Rs. 147.00</span>
            </p>
            {selected && <div className="mt-4 space-y-2 mb-6">
                <select className="w-full bg-white border rounded-lg p-2 text-[12px] text-gray-700 focus-visible:!outline-none focus-visible:!outline-offset-0 focus-visible:!shadow-none">
                    <option>Size</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>
                <select className="w-full bg-white border rounded-lg p-2 text-[12px] text-gray-700 focus-visible:!outline-none focus-visible:!outline-offset-0 focus-visible:!shadow-none">
                    <option>Size</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>
                <select className="w-full bg-white border rounded-lg p-2 text-[12px] text-gray-700 focus-visible:!outline-none focus-visible:!outline-offset-0 focus-visible:!shadow-none">
                    <option>Size</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>
            </div>}
            <p className="text-[12px] text-white font-medium absolute py-1 bg-orange-400 rounded-lg bottom-[-16px] translate-x-[-50%] left-[50%] text-center min-w-[60%]">
                You are saving 20%
            </p>
        </div>
    );
}

export default Bundle;