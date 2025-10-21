// ...existing code...
import React, { useState } from "react";
import DtiHeader from "../components/DtiHeader";

export default function DtiPage01() {
  const [money, setMoney] = useState("");
  const [people, setPeople] = useState("");
  const [moneyShare, setMoneyShare] = useState("0.00");

  const handleInputPeople = (e) => setPeople(e.target.value);

  const handleCalMoneyShareClick = () => {
    if (money === "" || people === "") {
      alert("กรุณาป้อนข้อมูลให้ครบ");
      return;
    }
    const moneyInput = parseFloat(money);
    const peopleInput = parseInt(people, 10);
    if (Number.isNaN(moneyInput) || Number.isNaN(peopleInput) || peopleInput === 0) {
      alert("จำนวนคนต้องไม่เท่ากับ 0 และข้อมูลต้องเป็นตัวเลข");
      return;
    }
    const result = moneyInput / peopleInput;
    setMoneyShare(result.toLocaleString("th-TH",{minimumFractionDigits:2, maximumFractionDigits:2}));
  };

  return (
    <div>
      <DtiHeader title="DtiPage A" detail="Hello" />
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        Money share v.1.0
      </div>
      <div className="mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col">
        <label>ป้อนเงิน (บาท)</label>
        <input
          value={money}
          placeholder="0.00"
          onChange={(e) => setMoney(e.target.value)}
          type="number"
          className="border border-gray-200 p-2 mt-2 mb-5"
        />
        <label>ป้อนคน (คน) </label>
        <input
          value={people}
          placeholder="0"
          onChange={handleInputPeople}
          type="number"
          className="border border-gray-200 p-2 mt-2 mb-5"
        />

        <button
          onClick={handleCalMoneyShareClick}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
        >
          คำนวณ
        </button>
        <div className="text-center mt-5">
          หารกันคนละ:
          <span className="text-red-500 font-bold text-3xl">{moneyShare}</span>
        </div>
      </div>
    </div>
  );
}
// ...existing code...