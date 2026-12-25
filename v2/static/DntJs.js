            const insuranceSelect = document.getElementById("insurance");
            const darmanSelect = document.getElementById("darman");
            const resultLabel = document.getElementById("resultLabel");
            const totalLabel = document.getElementById("totalLabel");
            let cart = [];
            const cartList = document.getElementById("cartList");
            function renderCart () {
                cartList.innerHTML = "";
                let total = 0;
                cart.forEach(function(index, position) {
                    const item = services[insuranceSelect.value][index];
                    total += item.price;
                    const li = document.createElement("li");
                    li.textContent = item.name + " - " + item.price.toLocaleString("fa-IR") + " ریال ";
                    const removeButton = document.createElement("button");
                    removeButton.textContent = "حذف";
                    removeButton.addEventListener("click", function() {
                        cart.splice(position, 1);
                        resultLabel.textContent = "";
                        renderCart();
                    });
                    li.appendChild(removeButton);
                cartList.appendChild(li);
                });
                if (cart.length > 0) {
                    totalLabel.textContent = "مجموع: " + total.toLocaleString("fa-IR") + " ریال";
                } else {
                    totalLabel.textContent = "";
                }
            }
            const services = {
                insurance: [
                    {name: "ترمیم کامپوزیت یک سطحی", price: 20000000},
                    {name: "ترمیم کامپوزیت دو سطحی", price: 30000000},
                    {name: "ترمیم کامپوزیت سه سطحی", price: 40000000},
                    {name: "ترمیم کامپوزیت چهار سطحی", price: 50000000},
                    {name: "درمان ریشه یک کاناله", price: 60000000},
                    {name: "درمان ریشه دو کاناله", price: 70000000},
                    {name: "درمان ریشه سه کاناله", price: 80000000},
                    {name: "درمان ریشه چهار کاناله", price: 90000000},
                    {name: "جرمگیری و بروساژ", price: 20000000},
                ],
                kosar: [
                    {name: "ترمیم", price: 21780000},
                    {name: "درمان ریشه", price: 38430000},
                ],
            };
            // وقتی بیمه تغییر میکند.
            insuranceSelect.addEventListener("change", function() {
                const selected = insuranceSelect.value;
                resultLabel.textContent = "";
                cart = [];
                renderCart();
                if (selected === "") {
                    darmanSelect.disabled = true;
                    darmanSelect.innerHTML =
                        '<option value = ""> لطفا نام شرکت بیمه را انتخاب کنید </option>';
                    return;
                }
                darmanSelect.disabled = false;
                darmanSelect.innerHTML = 
                    '<option value = ""> درمان مورد نظر را انتخاب کنید </option>';
                
                services[selected].forEach(function(item, index) {
                    const option = document.createElement("option");
                    option.value = index;
                    option.textContent = item.name;
                    darmanSelect.appendChild(option);
                });
            });
            // وقتی خدمت انتخاب میشود
document.getElementById("addBtn").addEventListener("click", function() {
    if (darmanSelect.value === "") {
        resultLabel.textContent = "ابتدا یک درمان انتخاب کنید";
        return;
    }
    cart.push(Number(darmanSelect.value));
    resultLabel.textContent = "";
    renderCart();
});

document.getElementById("calcbutton").addEventListener("click", async function() {
    const percent = document.getElementById("percent").value;
    if (cart.length === 0 || percent === "") {
        resultLabel.textContent = "درمان و درصد فرانشیز را وارد کنید";
        return;
    }
    const response = await fetch("/calculate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            insurance: insuranceSelect.value,
            indexes: cart,
            percent: percent
        })
    });
    const data = await response.json();
    resultLabel.textContent =
    "مبلغ قابل پرداخت (فرانشیز): " + data.amount.toLocaleString("fa-IR") + " ریال";
});
