var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescInput = document.getElementById("productDesc");
var productNameSearch = document.getElementById('searchProductByName');
var productData = document.getElementById("productData");
var addButtonText = document.getElementById("addButton");
var products;
var updateIndex;
var updateFlag = true;
var validationDiv = document.getElementById("validation");
function saveProducts() {
    localStorage.setItem("ourProducts", JSON.stringify(products));
}
if (localStorage.getItem('ourProducts') != null) {
    products = JSON.parse(localStorage.getItem('ourProducts'));
    display(products);
} else {
    products = [];
}


function addProduct() {
    if (!updateFlag) {
        updateProduct(updateIndex);
    }
    else {

        if (validationProduct()) {
            var product = {
                productName: productNameInput.value,
                productPrice: productPriceInput.value,
                productCategory: productCategoryInput.value,
                productDesc: productDescInput.value,
            }
            products.push(product);
            saveProducts();
            clearForm();
            display(products);
        }
    }
}
function display(products) {
    var cartoona = ``
    for (var i = 0; i < products.length; i++) {
        cartoona += `<tr>
                        <th scope="row">${i + 1}</th>
                        <td>${products[i].productName}</td>
                        <td>${products[i].productPrice}</td>
                        <td>${products[i].productCategory}</td>
                        <td>${products[i].productDesc}</td>
                        <td><button class="btn btn-outline-info" onclick="updateProduct(${i})">Update</button></td>
                        <td><button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button></td>
                    </tr>`
    }
    productData.innerHTML = cartoona;
}


function clearForm() {
    productNameInput.value = '';
    productPriceInput.value = '';
    productCategoryInput.value = '';
    productDescInput.value = '';
    validationDiv.innerHTML = "";
}

function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    display(products);
}

function searchProduct() {
    var productNameSearchInput = productNameSearch.value.toLowerCase();
    // var filteredProducts = [];
    // for (var i = 0; i < products.length; i++) {
    //     if (products[i].productName.toLowerCase().includes(productNameSearchInput)) {
    //         filteredProducts.push({...products[i],index:i});
    //     }
    // }
    // if (filteredProducts.length > 0) {
    //     display(filteredProducts);
    // }else{
    // productData.innerHTML = `<h2 class="text-danger">Product not found.</h2>`
    //    }

    var cartoona = ``
    for (var i = 0; i < products.length; i++) {
        if (products[i].productName.toLowerCase().includes(productNameSearchInput)) {
            cartoona += `<tr>
                        <th scope="row">${i + 1}</th>
                        <td>${products[i].productName}</td>
                        <td>${products[i].productPrice}</td>
                        <td>${products[i].productCategory}</td>
                        <td>${products[i].productDesc}</td>
                        <td><button class="btn btn-outline-info" onclick="updateProduct(${i})">Update</button></td>
                        <td><button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button></td>
                    </tr>`
        }
    }
    productData.innerHTML = cartoona;
    if (cartoona == "") {
        productData.innerHTML = `<h2 class="text-danger">Product not found.</h2>`;
    }
}

function updateProduct(index) {
    if (!updateFlag) {
        if (validationProduct()) {
            products[index].productName = productNameInput.value;
            products[index].productPrice = productPriceInput.value;
            products[index].productCategory = productCategoryInput.value;
            products[index].productDesc = productDescInput.value;
            clearForm();
            addButtonText.innerHTML = "Add Product";
            saveProducts();
            display(products);
            updateFlag = true;
        }
    }
    else {
        loadProduct(index);
    }
}
function loadProduct(index) {
    productNameInput.value = products[index].productName;
    productPriceInput.value = products[index].productPrice;
    productCategoryInput.value = products[index].productCategory;
    productDescInput.value = products[index].productDesc;
    addButtonText.innerHTML = "Update Product";
    updateIndex = index;
    updateFlag = false;
}
function validateProductName() {
    var regex = /^[A-Z][a-z]{3,8}$/;
    return regex.test(productNameInput.value);
}
function validateProductPrice() {
    var regex = /^[1-9]\d{3,4}$/;
    return regex.test(productPriceInput.value);
}
function validateProductCategory() {
    var regex = /^(mobile|TV|laptop)$/;
    return regex.test(productCategoryInput.value);
}
function validateProductDesc() {
    var regex = /^.{30,}$/;
    return regex.test(productDescInput.value);
}
function validationProduct() {
    if (!validateProductName()) {
        validationDiv.innerHTML = "Product name must start with a capital letter and contain 4 to 9 letters only.";
        return false;
    } else if (!validateProductPrice()) {
        validationDiv.innerHTML = "Price must be 1000–90000.";
        return false;
    } else if (!validateProductCategory()) {
        validationDiv.innerHTML = "Category must be Mobile, TV, or Laptop.";
        return false;
    } else if (!validateProductDesc()) {
        validationDiv.innerHTML = "Description must be at least 30 characters long..";
        return false;
    }
    else {
        validationDiv.innerHTML = "";
        return true;
    }
}