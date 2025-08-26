import { useState } from "react";

function Age() {
  const [age, setAge] = useState(19);
  function add() {
    setAge(age + 1)
  }
  function subtract() {
    setAge(age - 1)
  }
  function reset() {
    setAge(19)
  }

  return (
    <div>
      <h3>อายุ: {age} ปี</h3>
      <button onClick={add}>เพิ่ม</button>
      <button onClick={subtract}>ลด</button>
      <button onClick={reset}>เป็นค้างเริ่มต้น</button>
    </div>
  )
}

export default Age
