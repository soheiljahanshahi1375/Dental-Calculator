const insuranceSelect = document.getElementById("insurance");
            const darmanSelect = document.getElementById("darman");
            const resultLabel = document.getElementById("resultLabel");
            const addBtn = document.getElementById("addBtn");
            const selectedList = document.getElementById("selectedList");
            const totalLabel = document.getElementById("totalLabel");
            let selectedItems = [];
            const services = {
                insurance: [
                    {name: "ترمیم", price: 20000000},
                    {name: "درمان ریشه یک کانال معمولی", price: 42700000},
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
                selectedItems = [];
                render();
                addBtn.disabled = true;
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
            darmanSelect.addEventListener("change", function() {
                const insurance = insuranceSelect.value;
                const index = darmanSelect.value;

                if (index === "") {
                    resultLabel.textContent = "";
                    addBtn.disabled = true;
                    return;
                }
                    addBtn.disabled = false;
                const item = services[insurance][index];
                resultLabel.textContent =
                    item.name + " - مبلغ: " +
                    item.price.toLocaleString("fa-IR") + "ریال";
            });
            function formatPrice(n) {
                return n.toLocaleString("fa-IR") + "ریال";
            }
            function render() {
                selectedList.innerHTML = "";
                let total = 0;

                selectedItems.forEach(function(item, i) {
                    total += item.price;

                    const li = document.createElement("li");
                    li.textContent = item.name + " - " + formatPrice(item.price) + " ";

                    const delBtn = document.createElement("button");
                    delBtn.type = "button";
                    delBtn.textContent = "حذف";
                    delBtn.addEventListener("click", function() {
                        selectedItems.splice(i, 1);
                        render();
                    });
                    li.appendChild(delBtn);
                    selectedList.appendChild(li);
                });

                totalLabel.textContent =
                    selectedItems.length ? "جمع کل: " + formatPrice(total) : "";
            }
            addBtn.addEventListener("click", function() {
                const index = darmanSelect.value;
                if (index === "") return;

                const item = services[insuranceSelect.value][index];
                selectedItems.push(item);
                render();
            });