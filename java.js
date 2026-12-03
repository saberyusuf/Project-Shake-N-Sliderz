function calculate() {
    let burgchz1Q = Number(document.getElementById("burgchz1").value);
    let burgchz0Q = Number(document.getElementById("burgchz0").value);
    let friesQ = Number(document.getElementById("fries").value);
    let poutineQ = Number(document.getElementById("poutine").value);
    let shakeQ = Number(document.getElementById("shake").value);
    let popQ = Number(document.getElementById("pop").value);

    let friesSize = document.getElementById("friesSize").value;
    let friesPrice = 0;
    let poutineSize = document.getElementById("poutineSize").value;
    let poutinePrice = 0;

        if (friesSize == "Small") {
            friesPrice = 4.99;
        } else if (friesSize == "Medium") {
            friesPrice = 5.99;
        } else {
            friesPrice = 7.50;
        }

        if (poutineSize == "Small") {
            poutinePrice = 8.99;
        } else {
            poutinePrice = 11.99;
        }

    let burgchz1Total = burgchz1Q * 14.99;
    let burgchz0Total = burgchz0Q * 14.99;
    let friesTotal = friesQ * friesPrice;
    let poutineTotal = poutineQ * poutinePrice;
    let shakeTotal = shakeQ * 5.00;
    let popTotal = popQ * 3.99;
    let subTotal = burgchz1Total + burgchz0Total + friesTotal + poutineTotal + shakeTotal + popTotal;
    let gst = 0.05;
    let gstTotal = gst * subTotal;
    let finalTotal = subTotal + gstTotal;

    let shakeVar = document.getElementById("shakevar").value;
    let popVar = document.getElementById("popvar").value;

    let summary = "<b>Order Summary — Ready to place your order!</b><br><br>";

        if (burgchz1Q > 0) {
            summary = summary + "Z Slider (with Cheese) — $14.99 x" + burgchz1Q + " = $" + burgchz1Total.toFixed(2) + "<br>";
        }
        if (burgchz0Q > 0) {
            summary = summary + "Z Slider (without Cheese) — $14.99 x" + burgchz0Q + " = $" + burgchz0Total.toFixed(2) + "<br>";
        }
        if (friesQ > 0) {
            summary = summary + friesSize + " Z Fries — $" + friesPrice.toFixed(2) + " x" + friesQ + " = $" + friesTotal.toFixed(2) + "<br>";
        }
        if (poutineQ > 0) {
            summary = summary + poutineSize + " Z Poutine — $" + poutinePrice.toFixed(2) + " x" + poutineQ + " = $" + poutineTotal.toFixed(2) + "<br>";
        }
        if (shakeQ > 0) {
            summary = summary + shakeVar + " Z Shake — $5.00 x" + shakeQ + " = $" + shakeTotal.toFixed(2) + "<br>";
        }
        if (popQ > 0) {
            summary = summary + popVar + " Z Pop — $3.99 x" + popQ + " = $" + popTotal.toFixed(2) + "<br>";
        }

            summary = summary + "<br>Subtotal: $" + subTotal.toFixed(2) + "<br>GST (5%): $" + gstTotal.toFixed(2) + "<br><b>Total: $" + finalTotal.toFixed(2) + "</b>";

    document.getElementById("total").innerHTML = summary;
}