import { useState } from "react";
import Belle from "../assets/Belle.svg"
import Wise from "../assets/Wise.png"

function Tale() {
  const [data, setData] = useState([
    { id: 1, name: "น้ำ", gender: "หญิง" },
    { id: 2, name: "ธัน", gender: "ชาย" },
    { id: 3, name: "โดม", gender: "ชาย" },
  ]);

  const [show, setShow] = useState(true);

  return (
    <>
      <h1>จำนวนนักเรียน {data.length} คน</h1>
      <button onClick={() => setShow(!show)}>
        {show ? "ซ่อน" : "แสดง"}
      </button>

      <ul>
        {show && data.map((item) => (
          <li key={item.id}>
            <img 
              src={item.gender === "ชาย" ? Wise : Belle} 
              width={50} 
              height={50} 
              alt="รูปจ้า" 
              style={{ display: "inline-block", marginRight: "8px" }}
            />
            {item.id} | {item.name} | {item.gender}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Tale;
