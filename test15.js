//Arrow Function

const aa = () => {
    console.log(111)
}

//ถ้ามีคำสั่งเดียว ไม่ต้องใส่ปีกกาก็ได้
const aaa = () => console.log(111)

const bb = () => {
    return 222 * 10
}

//คำสั่งเดียวแบบเป็น return ไม่ต้องมีปีกกากับไม่ต้อง return
const bbb = () => 222 * 10

const cc = (xx) => {
    console.log(xx)
}

//ไม่ต้องใส่ปีกกา ไม่ต้องใส่วงเล็บถ้ามี parameter ตัวเดียว
const ccc = xx => console.log(xx)

const dd = (yy) => {
    return yy *10
}

//ไม่ต้องใส่ปีกกา ไม่ต้องใส่วงเล็บถ้ามี parameter ตัวเดียว
const ddd = yy => yy * 10