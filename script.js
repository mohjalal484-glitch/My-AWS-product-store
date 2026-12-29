
const API_URL = "https://n4phmbvayfnk4al4lw4mwsfx3m0rniyy.lambda-url.ap-southeast-2.on.aws/";

const productContainer = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Async function to fetch products
async function fetchProducts() {

    try {

        // Fetch data from AWS Lambda API
        const response = await fetch(API_URL);

        // Check API response
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        // Convert response into JSON
        const data = await response.json();

        console.log(data);

        // Check product data
        if (!data.success || !Array.isArray(data.products)) {
            throw new Error("Invalid product data");
        }

        // Display products
        displayProducts(data.products);

    } catch (err) {

        console.error("Error:", err);

        error.textContent = "Unable to load products. Please try again.";

    } finally {

        loading.style.display = "none";

    }
}

// Function to display products
function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + product.category;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + product.price.toLocaleString("en-IN");

        card.append(image, name, category, description, price);

        productContainer.appendChild(card);

    });

}

// Call the function
fetchProducts();
