


async function hello(){
    console.log("A")
    const res = await fetch("")

    console.log("B")

    return 100


}


console.log("X")
let x = hello()
console.log(x)