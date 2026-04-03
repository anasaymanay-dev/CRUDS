let titleInput = document.getElementById("title");
let priceInput = document.getElementById("price");
let taxesInput = document.getElementById("taxes");
let adsInput = document.getElementById("ads");
let discountInput = document.getElementById("discount");
let countInput = document.getElementById("count");
let categoryInput = document.getElementById("category");
let tbody = document.getElementById("tbody");
let create = document.getElementById("submit");
let deleteAll = document.getElementById("deleteAll");
let calcTotal = document.getElementById('calcTotal');
let search = document.getElementById('search');
let searchTitle = document.getElementById('searchTitle');
let searchCategory = document.getElementById('searchCategory');
let searchMode = 'title';
// get data from local storage
let data = JSON.parse(localStorage.getItem('products')) || [];
renderAllElements();

let mode = 'create'
let updateIndex;

[priceInput, taxesInput, adsInput, discountInput].forEach(input => {
    input.addEventListener('keyup', () => {
        calcTotal.innerHTML = `Total : ${getTotal()}`
    });
});

[titleInput, priceInput, taxesInput, adsInput, discountInput, countInput, categoryInput].forEach(function (input, index, arr) {
    input.addEventListener('keydown', function (e) {
        if (e.key === "Enter" && input.value.length > 0) {
            input.blur();
            if (index != arr.length - 1) {
                arr[index+1].focus();
            } else {
                createAndUpdate();
            }
        }
    });
})

create.addEventListener("click", function () {
    createAndUpdate();
});

searchTitle.addEventListener('click', function () {
    searchMode = 'title';
    search.placeholder = 'Search by Title';
    search.focus();
});

searchCategory.addEventListener('click', function () {
    searchMode = 'category';
    search.placeholder = 'Search by Category';
    search.focus();
});

search.addEventListener('keyup', function () {
    let value = search.value.toLowerCase();
    let table = '';

    for (let i = 0; i < data.length; i++) {

        if (searchMode === 'title') {
            if (data[i].title.toLowerCase().includes(value)) {
                table += createRow(data[i], i);
            }
        } else {
            if (data[i].category.toLowerCase().includes(value)) {
                table += createRow(data[i], i);
            }
        }

    }

    tbody.innerHTML = table;
});

function createRow(item, i) {
    return `
        <tr>
            <td>${i + 1}</td>
            <td>${item.title}</td>
            <td>${item.price}</td>
            <td>${item.taxes}</td>
            <td>${item.ads}</td>
            <td>${item.discount}</td>
            <td>${item.total}</td>
            <td>${item.category}</td>
            <td><button class="deleteRow" data-index="${i}">Delete</button></td>
            <td><button class="updateRow" data-index="${i}">Update</button></td>
        </tr>
    `;
}

deleteAll.addEventListener("click", function () {
    removeAll();
});

tbody.addEventListener('click', function (e) {
    if (e.target.classList.contains('deleteRow')) {
    let index = Number(e.target.dataset.index);
    data.splice(index, 1);
    addToLocalStorage(data);
    renderAllElements();
    }
    if (e.target.classList.contains('updateRow')) {
        let index = Number(e.target.dataset.index);
        updateRow(index);
    }
})

function updateRow(i) {
    
    // set data from data array to inputs feild
    titleInput.value = data[i].title;
    priceInput.value = data[i].price;
    taxesInput.value = data[i].taxes;
    adsInput.value = data[i].ads;
    discountInput.value = data[i].discount;
    categoryInput.value = data[i].category;
    
    create.innerText = 'Update';
    mode = 'update';
    updateIndex = i;
    calcTotal.innerHTML = `Total : ${getTotal()}`
    create.classList.add('update')
    countInput.classList.add('none');
    titleInput.focus();
    scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function createAndUpdate() {
    if (mode === 'create') {
        if (titleInput.value !== "" && priceInput.value !== "") {
            addData();
            addToLocalStorage(data);
            clearInputsValues();
            renderAllElements();
            calcTotal.innerHTML = `Total :`
        }
    } else {
        let total = getTotal();
        data[updateIndex].title = titleInput.value;
        data[updateIndex].price = priceInput.value;
        data[updateIndex].taxes = taxesInput.value;
        data[updateIndex].ads = adsInput.value;
        data[updateIndex].discount = discountInput.value;
        data[updateIndex].category = categoryInput.value;
        data[updateIndex].total = total;
        addToLocalStorage(data);
        clearInputsValues();
        renderAllElements();
        mode = 'create';
        create.innerHTML = 'Create';
        create.classList.remove('update');
        countInput.classList.remove('none');
        calcTotal.innerHTML = `Total :`
    }
}

function addData() {
    if (Number(countInput.value) === 0) {
        countInput.value = "1";
    }
    for (let i = 0; i < Number(countInput.value); i++) {
        let total = getTotal();
        let obj = {
        title: titleInput.value,
        price: priceInput.value,
        taxes: taxesInput.value,
        ads: adsInput.value,
        discount: discountInput.value,
        category: categoryInput.value,
        total: total,
        };
        data.push(obj);
    }
}

function clearInputsValues() {
    titleInput.value = "";
    priceInput.value = "";
    taxesInput.value = "";
    adsInput.value = "";
    discountInput.value = "";
    countInput.value = "";
    categoryInput.value = "";
}

function renderAllElements() {
    let table = '';
    tbody.innerHTML = "";
    for (let i = 0; i < data.length; i++) {
        data[i].id = i+1;
        table += `
                <tr>
                    <td>${data[i].id}</td>
                    <td>${data[i].title}</td>
                    <td>${data[i].price}</td>
                    <td>${data[i].taxes}</td>
                    <td>${data[i].ads}</td>
                    <td>${data[i].discount}</td>
                    <td>${data[i].total}</td>
                    <td>${data[i].category}</td>
                    <td><button class="deleteRow" data-index="${i}">Delete</button></td>
                    <td><button class="updateRow" data-index="${i}">Update</button></td>
                </tr> 
            `;
    }
    tbody.innerHTML = table;
    if (data.length === 0) {
        deleteAll.style.display = 'none';
    } else {
        deleteAll.style.display = 'block';
    }
}

function removeAll() {
    data = [];
    addToLocalStorage(data);
    renderAllElements();
}

function getTotal() {
    return Number(priceInput.value) +
        Number(taxesInput.value) +
        Number(adsInput.value) -
        Number(discountInput.value);
}

function addToLocalStorage(data) {
    localStorage.setItem('products', JSON.stringify(data));
}