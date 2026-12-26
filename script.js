function calculateProfit() {

    let purchase = Number(document.getElementById("purchase").value);
    let selling = Number(document.getElementById("selling").value);
    let quantity = Number(document.getElementById("quantity").value);

    if (purchase <= 0 || selling <= 0 || quantity <= 0) {
        document.getElementById("result").innerText =
            "Please enter valid details!";
        return;
    }

    let totalPurchase = purchase * quantity;
    let totalSelling = selling * quantity;

    let profitLoss = totalSelling - totalPurchase;

    let result = document.getElementById("result");

    if (profitLoss > 0) {
        result.innerText = "Profit: ₹" + profitLoss.toLocaleString("en-IN");
        result.style.color = "green";
    }
    else if (profitLoss < 0) {
        result.innerText = "Loss: ₹" + Math.abs(profitLoss).toLocaleString("en-IN");
        result.style.color = "red";
    }
    else {
        result.innerText = "No Profit No Loss";
        result.style.color = "blue";
    }
}