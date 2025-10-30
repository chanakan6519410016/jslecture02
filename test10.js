//3. no parameter, has return
funcE() //ทำได้ แต่ไม่ควรทำ
console.log( funcF() ) //ทำได้ แต่ไม่ควรทำ
function funcE( ){
    console.log('Wow...')
    return 100;
}

function funcF( ){
    let x = 100
    return x * 2;
}

funcE() //ทำได้ แต่ไม่ควรทำ เพราะมีค่า return ส่งกลับมา
funcF() //ทำได้ แต่ไม่ควรทำ เพราะมีค่า return ส่งกลับมา

console.log( funcE() )
let xx = funcF()
console.log( xx ) 