// slecting elements
const calculateBtn = document.getElementById('calculateBtn');
const totalDisplay = document.getElementById('totalAmount');
const breakdownDisplay = document.getElementById('breakdown');

// addEventListener for button click
calculateBtn.addEventListener('click', function() {

    // User input 
    let units = document.getElementById('unitInput').value;

    // Input ko number me convert karna
    units = Number(units);

    // Input check (negative or empty)
    if (units < 0 || units === "") {
        totalDisplay.textContent = "Invalid Input";
        breakdownDisplay.innerHTML = "";
        return;
    }

    // Variables initialize 
    let remainingUnits = units;
    let totalBill = 0;
    let breakdownText = "";

    // define slabs
    const slabs = [
        { limit: 100, rate: 10 },
        { limit: 200, rate: 15 },
        { limit: 300, rate: 20 },
        { limit: 500, rate: 25 }
    ];

    // Slab wise calculation
    for (let i = 0; i < slabs.length; i++) {
        if (remainingUnits <= 0) break;

        let unitsInThisSlab = Math.min(remainingUnits, slabs[i].limit);
        let amount = unitsInThisSlab * slabs[i].rate;

        totalBill += amount;
        breakdownText += unitsInThisSlab + " units @ Rs. " + slabs[i].rate + " = Rs. " + amount + "<br>";

        remainingUnits -= unitsInThisSlab;
    }

    // Result display karna
    totalDisplay.textContent = "Total: Rs. " + totalBill;
    breakdownDisplay.innerHTML = breakdownText;
});
