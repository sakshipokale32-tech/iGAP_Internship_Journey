
const API_URL = "https://fakestoreapi.com/products";

// Fetch all products
async function getProducts() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        document.getElementById("totalProducts").innerText =
            products.length + " Products";

        displayProducts(products);

    }

    catch (error) {

        document.getElementById("productContainer").innerHTML =
            `<div class="col-12 text-center text-danger">
                ${error.message}
            </div>`;

    }

}


// Display products in Bootstrap cards
function displayProducts(products) {

    let container = document.getElementById("productContainer");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

            <div class="col-12 col-sm-6 col-md-4 col-lg-3">

                <a href="product.html?id=${product.id}"
                   class="text-decoration-none text-dark">

                    <div class="card product-card h-100 shadow-sm border-0">

                        <!-- Product Image -->
                        <img src="${product.image}"
                             class="card-img-top product-img"
                             alt="${product.title}">

                        <div class="card-body d-flex flex-column">

                            <!-- Category -->
                            <small class="text-primary text-uppercase mb-2">
                                ${product.category}
                            </small>

                            <!-- Product Name -->
                            <h6 class="fw-bold product-title">
                                ${product.title}
                            </h6>

                            <!-- Rating -->
                            <p class="text-warning mb-2">
                                ★ ${product.rating.rate}
                                <small class="text-muted">
                                    (${product.rating.count} reviews)
                                </small>
                            </p>

                            <!-- Price -->
                            <h5 class="fw-bold text-success">
                                $${product.price}
                            </h5>

                            <!-- Button -->
                            <span class="btn btn-primary mt-auto">
                                View Product
                            </span>

                        </div>

                    </div>

                </a>

            </div>

        `;

    });

}

// Call function
getProducts();
