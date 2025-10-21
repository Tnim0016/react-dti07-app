import React from "react";
import DtiHeader from "../components/DtiHeader";

export default function DtiPage02() {
  const [title, setTitle] = React.useState("");
  const [fullname, setFullname] = React.useState("");
  const [faculty, setFaculty] = React.useState("");
  const [showwelcome, setShowwelcome] = React.useState("");

  const handleWelcome = () => {
    if (title === "" || fullname === "" || faculty === "") {
      alert("กรุณาป้อนข้อมูลให้ครบ");
      return;
    }
  }
  setShowwelcome(`ยินดีต้อนรับ ${title} ${fullname} คณะ${faculty} `);
  return (
    <div>
      <DtiHeader title="DtiPage B" detail="Heyy" />
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        การจัดการ State กับ form
      </div>
      <div
        className="mt-10 w8/12 border-2 border-gray-200 mx-auto p-8
      shadow-lg rounded-xl flex flex-col"
      >
        <label>คำนำหน้า</label>
        <div className="flex gap-2 mt-2 mb-5">
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name="dtiTitle" value="นาย"checked />
          นาย
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name="dtiTitle" value="นาง" />
          นาง
          <input onChange={(e) => setTitle(e.target.value)} type="radio" name="dtiTitle" value="นางสาว" />
          นางสาว
        </div>
        <label>ป้อนชื่อ</label>
      <input value={fullname} onChange={(e) => setFullname(e.target.value)} type="text" className="border border-gray-400 p-2 mt-2 mb-5 rounded" />
      <label>คณะ</label>
      <select value={faculty} onchange={(e) => setFaculty(e.target.faculty)} className="border border-gray-400 p-2 mt-2 mb-5 rounded">
        <option value="">--เลือกคณะ--</option>
        <option value="ศิลปศาสตร์และวิทยาศาสตร์">ศิลปศาสตร์และวิทยาศาสตร์</option>
        <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
        <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
        <option value="นิติศาสตร์">นิติศาสตร์</option>
      </select>
      <button onClick={handleWelcome}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        welcome
      </button>
      <h1 className="text-center mt-10 text-red-500 font-bold text-3xl">
        {showwelcome  }
      </h1>
      </div>
    </div>
  );
}
