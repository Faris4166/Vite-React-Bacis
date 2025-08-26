import { useState } from "react"

function Tale() {
    const [data, setData] = useState([
        { id: 1, name: "น้ำ", gender: "หญิง" },
        { id: 2, name: "ธัน", gender: "ชาย" },
        { id: 3, name: "โดม", gender: "ชาย" }
    ])

    return (
        <>
            <h1>จำนวนนักเรียน {data.length} คน</h1>
            <ul>
                {data.map((item) => (
                    <li key={item.id}>
                        {item.id} | {item.name} | {item.gender}
                    </li>
                ))}
            </ul>
        </>
    )
}

export default Tale
