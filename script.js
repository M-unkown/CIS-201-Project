function showCurrentDate() {
    let dateElement = document.getElementById("current-date");
    if (dateElement) {
        let today = new Date();
        dateElement.innerText = "Today's Date: " + today.toDateString();
    }
}

// الدالة 2: إظهار أو إخفاء تفاصيل العرض الخاص
function toggleOffer() {
    let offerBox = document.getElementById("special-offer");
    if (offerBox.style.display === "none" || offerBox.style.display === "") {
        offerBox.style.display = "block";
    } else {
        offerBox.style.display = "none";
    }
}

// الدالة 3: التحقق من الفورم، حساب السعر الإجمالي، وعرض البيانات
function processOrder(event) {
    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let bookPrice = Number(document.getElementById("bookSelect").value);
    let quantity = Number(document.getElementById("quantity").value);

    if (name === "" || quantity <= 0) {
        alert("Please enter your name and a valid quantity!");
        return;
    }

    let total = bookPrice * quantity;

    let summaryBox = document.getElementById("orderSummary");
    summaryBox.style.display = "block";
    summaryBox.innerHTML =
        "<h3>Order Confirmed!</h3>" +
        "<p><strong>Customer Name:</strong> " + name + "</p>" +
        "<p><strong>Quantity:</strong> " + quantity + "</p>" +
        "<p><strong>Total Price:</strong> " + total + " SAR</p>";

    alert("Thank you " + name + "! Your order has been calculated.");
}

// الدالة 4: تغيير لون خلفية الصفحة ونص الزر
function changeTheme() {
    let body = document.body;
    let btn = document.getElementById("themeBtn");

    if (body.style.backgroundColor === "darkslategray") {
        body.style.backgroundColor = "#f4f4f9";
        btn.innerText = "Switch to Dark Background";
    } else {
        body.style.backgroundColor = "darkslategray";
        btn.innerText = "Switch to Light Background";
    }
}