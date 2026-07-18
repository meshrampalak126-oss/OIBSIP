function convertTemp() {

    const temp = parseFloat(document.getElementById("temp").value);
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const result = document.getElementById("result");

    if (isNaN(temp)) {
        result.innerHTML = "Result : Enter a valid temperature!";
        return;
    }

    let celsius;

    // Convert input to Celsius
    if (from === "C") {
        celsius = temp;
    } 
    else if (from === "F") {
        celsius = (temp - 32) * 5 / 9;
    } 
    else {
        celsius = temp - 273.15;
    }

    let output;

    // Convert Celsius to selected unit
    if (to === "C") {
        output = celsius;
    } 
    else if (to === "F") {
        output = (celsius * 9 / 5) + 32;
    } 
    else {
        output = celsius + 273.15;
    }

    result.innerHTML = `Result : ${output.toFixed(2)} °${to}`;
}

function resetForm() {

    document.getElementById("temp").value = "";
    document.getElementById("from").selectedIndex = 0;
    document.getElementById("to").selectedIndex = 0;
    document.getElementById("result").innerHTML = "Result : --";

}