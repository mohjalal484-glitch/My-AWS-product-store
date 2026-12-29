
const API_URL = "https://bgmwbvilq5bzn6f4rapln6nslu0pwboy.lambda-url.ap-southeast-2.on.aws/";

const productContainer = document.getElementById("product-container");
const statusMessage = document.getElementById("status");

// Fetch products from AWS Lambda
async function fetchProducts() {

    try {

        statusMessage.textContent = "Loading products...";

        // Send GET request to AWS Lambda
        const response = await fetch(API_URL);

        // Check API response
        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        // Convert response into JSON
        const data = await response.json();

        console.log("API Response:", data);

        // Identify product array
        const products = Array.isArray(data)
            ? data
            : data.products;

        if (!Array.isArray(products)) {
            throw new Error("Products array not found in API response");
        }

        // Clear loading message
        statusMessage.textContent = "";

        // Display products
        displayProducts(products);

    } catch (error) {

        console.error("Error fetching products:", error);

        statusMessage.textContent =
            "Unable to load products. Please check the API.";

    }
}

// Display products on frontend
function displayProducts(products) {

    productContainer.innerHTML = "";

    if (products.length === 0) {
        statusMessage.textContent = "No products found.";
        return;
    }

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image || product.imageUrl || "";
        image.alt = product.name || "Product";
        
        const title = document.createElement("h3");
        title.textContent = product.name || product.title || "Unnamed Product";

        const description = document.createElement("p");
        description.textContent = product.description || "No description available";

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + (product.price ?? "N/A");

        const button = document.createElement("button");
        button.textContent = "View Product";

        card.append(image, title, description, price, button);

        productContainer.appendChild(card);

    });
}

// Run function when page loads
fetchProducts();
