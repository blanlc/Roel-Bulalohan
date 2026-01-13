// Sample dish data with categories (replace with real ones from Roel's Bulalohan ATBP)
const dishes = [
    { id: 1, name: "Bulalo (Beef Shank Soup)", price: 200, image: "./Product Pictures/Bulalo.png", description: "Slow‑simmered beef brisket with grilled bone marrow in a rich, hearty broth.", category: "Soup" },
    { id: 2, name: "Blueberry Milkshake", price: 80, image: "./Product Pictures/Blueberry Milkshake.jpg", description: "Refreshing shaved ice with fruits and leche flan.", category: "Desserts" },
    { id: 3, name: "Pork Sisig with Rice", price: 120, image: "./Product Pictures/Pork Sisig with Rice.jpg", description: "Sizzling chopped pork with onions and chili paired with garlic rice.", category: "Rice Meal" },
    { id: 4, name: "Beef Tapa with Rice", price: 100, image: "./Product Pictures/Beef Tapa with Rice.jpg", description: "Marinated beef, egg, and garlic rice.", category: "Rice Meal" },
    { id: 5, name: "Salmon Belly Sinigang", price: 130, image: "./Product Pictures/Salmon Belly Sinigang.jpg", description: "Rich salmon belly in a tangy tamarind broth.", category: "Soup" },
    { id: 6, name: "Mango Nutella Crepe", price: 120, image: "./Product Pictures/Mango Nutella Crepe.jpg", description: "A delicate French pancake filled with creamy chocolate-hazelnut spread and fresh mango slices.", category: "Desserts" },
    { id: 7, name: "Boneless Bangus with Rice", price: 130, image: "./Product Pictures/Boneless with Rice.jpg", description: "Fried Boneless Milkfish, egg, and garlic rice. ", category: "Rice Meal" },
    { id: 8, name: "Calamares with Onion Rings", price: 150, image: "./Product Pictures/Calamares with Onion Rings.jpg", description: "Crispy fried squid with Onion Rings.", category: "Starter Meal" },
    { id: 9, name: "Szechuan Shrimp", price: 250, image: "./Product Pictures/Szechuan Shrimp.jpg", description: "Crispy fried squid with Onion Rings.", category: "Starter Meal" },
    { id: 10, name: "Lomi with Bulalo", price: 150, image: "./Product Pictures/Lomi with Bulalo.jpg", description: "Hearty beef marrow stew paired with rich noodle soup.", category: "Soup" },
    { id: 11, name: "Pork Sisig", price: 250, image: "./Product Pictures/Pork Sisig Ala Carte.jpg", description: "Chopped lechon meat, sauteed in onion, garlic and chilies topped with aioli. ", category: "Ala Carte" },
    { id: 12, name: "Lechon Kawali Kare-Kare", price: 250, image: "./Product Pictures/Lechon Kawali Kare Kare.jpg", description: "Tender pork belly slice, fried until crispy in our kare-kare sauce.", category: "Ala Carte" },
    { id: 13, name: "Pork Salpicao", price: 120, image: "./Product Pictures/Pork Salpicao.jpg", description: "Tender premium pork served with pickled Korean radish to refresh your palate and enhance the flavor.", category: "Rice Meal" },
    { id: 14, name: "Salmon Tempura", price: 180, image: "./Product Pictures/Salmon Tempura.jpg", description: "Crispy Salmon tempura paired with cream cheese dip.", category: "Starter Meal" },
    { id: 15, name: "Beef Pares", price: 120, image: "./Product Pictures/Beef Pares.jpg", description: "Featuring tender, braised beef stewed in a sweet and savory sauce.", category: "Soup" },
    { id: 16, name: "Lechon Kawali with Rice", price: 185, image: "./Product Pictures/Lechon Kawali.jpg", description: "Crispy pork skin with tender meat inside paired with special sauce and garlic rice.", category: "Rice" },
    { id: 17, name: "Nutella Strawberry Crepe", price: 120, image: "./Product Pictures/Nutella Strawberry Crepe.jpg", description: "Nutella strawberry crepe with dried rose petals.", category: "Desserts" },
];

const categories = ["Starter Meal", "Rice Meal", "Soup", "Ala Carte" ,"Desserts"];
// Load dishes on page load
document.addEventListener('DOMContentLoaded', () => {
    loadMenu();
    // Handle search bar input
    document.getElementById('search-bar').addEventListener('input', filterDishes);
});

// Function to load menu with categories
function loadMenu(filteredDishes = dishes) {
    const menuContent = document.getElementById('menu-content');
    menuContent.innerHTML = ''; // Clear existing
    if (filteredDishes.length === 0) {
        menuContent.innerHTML = '<p>No dishes found matching your search.</p>';
        return;
    }
    categories.forEach(category => {
        const categoryDishes = filteredDishes.filter(dish => dish.category === category);
        if (categoryDishes.length > 0) {
            const section = document.createElement('div');
            section.className = 'category-section';
            section.innerHTML = `<h3>${category}</h3><div class="dish-grid" id="${category.toLowerCase().replace(' ', '-')}-grid"></div>`;
            menuContent.appendChild(section);
            loadDishesIntoGrid(categoryDishes, `${category.toLowerCase().replace(' ', '-')}-grid`);
        }
    });
}

// Function to load dishes into a specific grid
function loadDishesIntoGrid(dishList, gridId) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';
    dishList.forEach(dish => {
        const card = document.createElement('div');
        card.className = 'dish-card';
        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}">
            <h3>${dish.name}</h3>
            <p>₱${dish.price}</p>
            <p>${dish.description}</p>
        `;
        grid.appendChild(card);
    });
}

// Filter dishes based on search query
function filterDishes() {
    const query = document.getElementById('search-bar').value.toLowerCase();
    const filtered = dishes.filter(dish =>
        dish.name.toLowerCase().includes(query) || dish.description.toLowerCase().includes(query)
    );
    loadMenu(filtered);
}