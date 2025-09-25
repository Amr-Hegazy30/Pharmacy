const medicines = [
    { id: 1, name: "Paracetamol", price: 5.00, image: "./Paracetamol.jpeg" },
    { id: 2, name: "Ibuprofen", price: 7.50, image: "./Ibuprofen.jpeg" },
    { id: 3, name: "Aspirin", price: 4.00, image: "./Aspirin.jpeg" },
    { id: 4, name: "Amoxicillin", price: 10.00, image: "./Amoxicillin.jpeg" },
    { id: 5, name: "Cough Syrup", price: 8.00, image: "./Cough Syrup.jpeg" },
    { id: 6, name: "Vitamin C", price: 6.00, image: "./Vitamin C.jpeg" },
    { id: 7, name: "Antacid", price: 3.50, image: "./Antacid.jpeg" },
    { id: 8, name: "Antihistamine", price: 9.00, image: "./Antihistamine.jpeg" },
    { id: 9, name: "Eye Drops", price: 5.50, image: "./EyeDrops.jpeg" },
    { id: 10, name: "Bandages", price: 2.50, image: "./Bandages.jpeg" },
    { id: 11, name: "Antiseptic Cream", price: 4.50, image: "./AntisepticCream.jpeg" },
    { id: 12, name: "Inhaler", price: 15.00, image: "./Inhaler.jpeg" },
    { id: 13, name: "Pain Relief Gel", price: 7.00, image: "./PainReliefGel.jpeg" },
    { id: 14, name: "Cold Medicine", price: 6.50, image: "./ColdMedicine.jpeg" },
    { id: 15, name: "Allergy Tablets", price: 8.50, image: "./AllergyTablets.jpg" },
    { id: 16, name: "Antifungal Cream", price: 5.50, image: "./AntifungalCream.jpeg" },
    { id: 17, name: "Thermometer", price: 12.00, image: "./Thermometer.webp" },
    { id: 18, name: "Glucose Tablets", price: 4.00, image: "./GlucoseTablets.jpeg" },
    { id: 19, name: "Nasal Spray", price: 7.50, image: "./NasalSpray.jpeg" },
    { id: 20, name: "Hand Sanitizer", price: 3.00, image: "./HandSanitizer.jpeg" }
];

const medicineList = document.getElementById('medicineList');
const cartList = document.getElementById('cartList');
const totalPriceElement = document.getElementById('totalPrice');
let cart = [];
let totalPrice = 0;

// Function to display medicines
function displayMedicines(medicines) {
    medicineList.innerHTML = '';  // Clear any existing list items
    medicines.forEach(medicine => {
        const li = document.createElement('li');
        
        // Create an image element
        const img = document.createElement('img');
        img.src = medicine.image;  // Set the source to the image path
        img.alt = medicine.name;   // Alt text for the image
        img.style.width = '50px';  // Set the width of the image
        img.style.height = '50px'; // Set the height of the image
        img.style.marginRight = '10px'; // Space between image and text
        
        // Create a text node for the medicine name and price
        const text = document.createTextNode(`${medicine.name} - $${medicine.price.toFixed(2)}`);
        
        // Create the "Add to Cart" button
        const addButton = document.createElement('button');
        addButton.textContent = 'Add to Cart';
        addButton.addEventListener('click', () => addToCart(medicine));
        
        // Append elements to the list item
        li.appendChild(img);      // Add image to the list item
        li.appendChild(text);     // Add text to the list item
        li.appendChild(addButton); // Add button to the list item
        
        // Append the list item to the medicine list
        medicineList.appendChild(li);
    });
}

// Function to add medicine to cart
function addToCart(medicine) {
    cart.push(medicine);
    totalPrice += medicine.price;
    updateCart();
}

// Function to update cart display
function updateCart() {
    cartList.innerHTML = ''; // Clear the current cart
    cart.forEach(medicine => {
        const li = document.createElement('li');
        li.textContent = medicine.name;
        cartList.appendChild(li);
    });
    totalPriceElement.textContent = `Total: $${totalPrice.toFixed(2)}`;
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const filteredMedicines = medicines.filter(medicine => 
        medicine.name.toLowerCase().includes(searchTerm)
    );
    displayMedicines(filteredMedicines);
});

// Initial display of medicines
displayMedicines(medicines);

// Clear search field and add animation
document.getElementById('clearSearch').addEventListener('click', function () {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = ''; // Clear input field
    this.classList.add('clear-animated'); // Add shake animation
    setTimeout(() => this.classList.remove('clear-animated'), 500); // Remove animation
});

// Clear cart and reset total price with animation
document.getElementById('clearCart').addEventListener('click', function () {
    const cartList = document.getElementById('cartList');
    cartList.innerHTML = ''; // Clear cart items
    document.getElementById('totalPrice').textContent = 'Total: $0.00'; // Reset total price
    this.classList.add('clear-animated'); // Add shake animation
    setTimeout(() => this.classList.remove('clear-animated'), 500); // Remove animation
});
