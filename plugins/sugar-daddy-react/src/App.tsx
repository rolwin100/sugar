import { useState } from "react";
import Bundle from "./components/bundle";

function App() {
  const [selected, setSelected] = useState("2");
  return (
    <div className="mb-10">
      <h2 className="!text-[20px] font-semibold text-gray-800 mb-8">
        Select your combo and get a discount.
      </h2>
      <div className="px-8 py-10 mx-auto bg-white rounded-2xl shadow-md">
        <Bundle selected={selected === "1"} mostPopular={false} setSelected={() => setSelected("1")} />
        <Bundle selected={selected === "2"} mostPopular setSelected={() => setSelected("2")} />
        <Bundle selected={selected === "3"} mostPopular={false} setSelected={() => setSelected("3")} />
        <div className="mt-6">
          <button className="cursor-pointer w-full bg-slate-700 text-white py-2 rounded-lg font-medium hover:bg-slate-900">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;