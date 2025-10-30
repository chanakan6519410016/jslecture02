//4. have parameter, has return
function funcG(a, b, c){
    let result = a * b * c;
    return result / 3;
}

function funcH (fname, lname){
    return `${fname} ${lname}`
}

console.log(funcG(10, 20, 30));
console.log(funcH("John", "Doe"));

let fullName = funcH("Jame", "Smith")
console.log(fullName)