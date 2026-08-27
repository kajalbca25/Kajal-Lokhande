function runProgram() {

    // ----------------------------
    // 1. VARIABLES
    // ----------------------------

    let name = "kajal";
    let age = 19;

    // ----------------------------
    // 2. OPERATORS
    // ----------------------------

    let a = 10;
    let b = 8;

    let addition = a + b;
    let subtraction = a - b;
    let multiplication = a * b;
    let division = a / b;

    // ----------------------------
    // 3. CONDITIONAL STATEMENT
    // ----------------------------

    let result;

    if (age >= 18) {
        result = "Like to play music";
    } else {
        result = "Not like to play music";
    }

    // ----------------------------
    // 4. LOOP
    // ----------------------------

    let numbers = "";

    for (let i = 1; i <= 5; i++) {
        numbers += i + " ";
    }

    // ----------------------------
    // 5. FUNCTION
    // ----------------------------

    function greet(studentName) {
        return "Hello, " + studentName + "!";
    }

    let message = greet(name);

    // ----------------------------
    // DISPLAY OUTPUT
    // ----------------------------

    document.getElementById("output").innerHTML = `
        <h3>Output</h3>

        <p><b>Variable - Name:</b> ${name}</p>
        <p><b>Variable - Age:</b> ${age}</p>

        <h4>Operators</h4>
        <p>Addition: ${addition}</p>
        <p>Subtraction: ${subtraction}</p>
        <p>Multiplication: ${multiplication}</p>
        <p>Division: ${division}</p>

        <h4>Conditional Statement</h4>
        <p>${result}</p>

        <h4>Loop</h4>
        <p>Numbers from 1 to 5: ${numbers}</p>

        <h4>Function</h4>
        <p>${message}</p>
    `;
}