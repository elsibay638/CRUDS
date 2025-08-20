let title = document.getElementById("title");
let price = document.getElementById("price");
let ads = document.getElementById("ads");
let taxes = document.getElementById("taxes");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let mood = "create";
let tem;
//Total
function gettotal() {
  if (price.value != "") {
    let result = +price.value + +ads.value + +taxes.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "#a00d02";
  }
}
//creat localstorge
let datapro;

if (localStorage.product != null) {
  datapro = JSON.parse(localStorage.product);
} else {
  datapro = [];
}

submit.onclick = function () {
  let newpro = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    count: count.value,
    discount: discount.value,
    total: total.innerHTML,
    category: category.value,
  };
  if (mood === "create") {
    if (newpro.count > 1) {
      for (let i = 0; i < newpro.count; i++) {
        datapro.push(newpro);
      }
    } else {
      datapro.push(newpro);
    }
  } else {
    datapro[tem] = newpro;
    mood = "create";
    count.style.display = "block";
    submit.innerHTML = "create";
  }

  localStorage.setItem("product", JSON.stringify(datapro));
  showdata();
  cleardata();
};

//delete the data when onclick (create)
function cleardata() {
  title.value = "";
  price.value = "";
  ads = ads.value = "";
  discount = discount.value = "";
  count = count.value = "";
  category = category.value = "";
  total = total.innerHTML = "";
}
//show data
function showdata() {
  gettotal();
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    table += `
    <tr>
    <td>${i}</td>
    <td>${datapro[i].title}</td>
    <td>${datapro[i].price}</td>
    <td>${datapro[i].taxes}</td>
    <td>${datapro[i].ads}</td>
    <td>${datapro[i].discount}</td>
    <td>${datapro[i].total}</td>
    <td>${datapro[i].category}</td>

    <td><button  onclick="updatedata(${i})"id="update">update</button></td>
      <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
    </tr>
    `;
  }
  document.getElementById("tbody").innerHTML = table;
  let btndele = document.getElementById("deleteAll");
  if (datapro.length > 0) {
    btndele.innerHTML = `
    <button onclick="deleteAll()"> delete All(${datapro.length})</button>
    `;
  } else {
    btndele.innerHTML = ``;
  }
}
showdata();

//delete data
function deletedata(i) {
  datapro.splice(i, 1);
  localStorage.product = JSON.stringify(datapro);
  showdata();
}
//delete All
function deleteAll() {
  localStorage.clear();
  datapro.splice(0);
  showdata();
}

function updatedata(i) {
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  category.value = datapro[i].category;
  count.style.display = "none";
  submit.innerHTML = "Update";
  mood = "update";
  tem = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });

  gettotal();
}

let searchmood = "title";
function getsearchmood(id) {
  let search = document.getElementById("search");
  search.focus();
  if (id == "searchtitle") {
    searchmood = "title";
    search.placeholder = "search by title";
  } else {
    searchmood = "category";
    search.placeholder = "search by category";
  }
}

function searchdata(value) {
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    if (searchmood == "title") {
      if (datapro[i].title.includes(value)) {
        table += `
  <tr>
    <td>${i}</td>
    <td>${datapro[i].title}</td>
    <td>${datapro[i].price}</td>
    <td>${datapro[i].taxes}</td>
    <td>${datapro[i].ads}</td>
    <td>${datapro[i].discount}</td>
    <td>${datapro[i].total}</td>
    <td>${datapro[i].category}</td>

    <td><button  onclick="updatedata(${i})"id="update">update</button></td>
      <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
    </tr>
      `;
      }
    } else {
      let table = "";

      if (datapro[i].category.includes(value)) {
        table += `
  <tr>
    <td>${i}</td>
    <td>${datapro[i].title}</td>
    <td>${datapro[i].price}</td>
    <td>${datapro[i].taxes}</td>
    <td>${datapro[i].ads}</td>
    <td>${datapro[i].discount}</td>
    <td>${datapro[i].total}</td>
    <td>${datapro[i].category}</td>

    <td><button  onclick="updatedata(${i})"id="update">update</button></td>
      <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
    </tr>
      `;
      }
    }
  }
  document.getElementById("tbody").innerHTML = table;
}
