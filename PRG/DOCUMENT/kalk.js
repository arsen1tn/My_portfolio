 const num1 = document.getElementById("1num");
    const operation = document.getElementById("func");
    const num2 = document.getElementById("2num");
    const result = document.getElementById("result");
    const button = document.getElementById("subm");

    button.addEventListener("click", ()=> {
        const a = Number(num1.value);
        const b = Number(num2.value);
        const op = operation.value;
        
        let res;

        if (op === "+") res = a + b;
        if (op === "-") res = a - b;
        if (op === "*") res = a * b;
        if (op === "/") res = a / b;
        if (op === "**") res = a ** b;
        if (op === "sqrt") {
            if (b < 0) {

                res = Math.sqrt(-b)+"*i"
            }
        else {
             res = Math.sqrt(b);
        }
    }
        if (op === "sqrt") {
            if (a != "") {
                 res = b ** (1/a);
            }
        }
        
        
        if (typeof res === "number"){
            res = res.toFixed(1)
        }
        result.textContent = res;
    });