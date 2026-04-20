let title = document.querySelector("#title");
let price = document.querySelector("#price");
let taxes = document.querySelector("#taxes");
let ads = document.querySelector("#ads");
let discount = document.querySelector("#discount");
let total = document.querySelector("#total");
let count = document.querySelector("#count");
let category = document.querySelector("#category");
let submit = document.querySelector("#submit");
let mood = "create";
let searchMood = "searchTitle";
let tmp;

//we need function to get the total
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "#a00d02";
  }
}

//we need function to create the product
//save data in local storage
let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}

submit.onclick = function () {
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };
  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    newPro.count < 100
  ) {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = "create";
      submit.innerHTML = "Create";
      count.style.display = "block";
    }
    clearInputs();
  }

  localStorage.setItem("product", JSON.stringify(dataPro));

  showProducts();
};

//clear inputs
function clearInputs() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

// read products
function showProducts() {
  getTotal();
  let table = "";
  let tbody = document.querySelector("#tbody");
  for (let i = 0; i < dataPro.length; i++) {
    table += `
    <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        
        <td>
            <button onclick="updateData(${i})" class="update">update</button>
        </td>
        <td>
            <button onclick="deleteData(${i})" class="delete">delete</button>
        </td>
    </tr>
    `;
    if (dataPro.length > 0) {
      document.querySelector("#deleteAll").innerHTML =
        `<button onclick="deleteAllProducts()">Delete All (${dataPro.length})</button>`;
    } else {
      document.querySelector("#deleteAll").innerHTML = "";
    }
  }
  tbody.innerHTML = table;
}
showProducts();
// delete one product
function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showProducts();
}
// delete all products

function deleteAllProducts() {
  dataPro.splice(0);
  localStorage.clear();
  document.querySelector("#deleteAll").innerHTML = "";
  showProducts();
}
// count products

// update product
function updateData(i) {
  mood = "update";
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  category.value = dataPro[i].category;
  getTotal();
  count.style.display = "none";
  submit.innerHTML = "Update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });

  // category.value = dataPro[i].category;

  // deleteData(i);
}
// search product
function getSearchMood(id) {
  let search = document.querySelector("#search");
  if (id === "searchTitle") {
    searchMood = "searchTitle";
  } else {
    searchMood = "searchCategory";
  }
  search.placeholder = `Search By ${searchMood}`;
  search.focus();
  search.value = "";
  showProducts();
}

function searchData(value) {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood === "searchTitle") {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
    <tr>
         <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td>
            <button onclick="updateData(${i})" class="update">update</button>
        </td>
        <td>
            <button onclick="deleteData(${i})" class="delete">delete</button>
        </td>
    </tr>
    `;
      }
    } else {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        table += `
    <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td>
            <button onclick="updateData(${i})" class="update">update</button>
        </td>
        <td>
            <button onclick="deleteData(${i})" class="delete">delete</button>
        </td>
    </tr>
    `;
      }
    }
  }
  tbody.innerHTML = table;
}
//clean data
