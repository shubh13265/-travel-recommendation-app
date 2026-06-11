const recommendationsData = {
    beaches: [
        {
            name: "Bora Bora, French Polynesia",
            imageUrl: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=600&q=80",
            description: "Experience the crystal clear waters and beautiful overwater bungalows."
        },
        {
            name: "Maldives",
            imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80",
            description: "Pristine white sand beaches and incredible marine life."
        }
    ],
    temples: [
        {
            name: "Angkor Wat, Cambodia",
            imageUrl: "https://images.unsplash.com/photo-1600018596634-11f81dfad9fa?auto=format&fit=crop&w=600&q=80",
            description: "The largest religious monument in the world, an architectural masterpiece."
        },
        {
            name: "Kyoto Temples, Japan",
            imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
            description: "Explore the serene zen gardens and historic wooden structures."
        }
    ],
    countries: [
        {
            name: "Italy",
            imageUrl: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80",
            description: "Discover ancient ruins, stunning coastlines, and incredible cuisine."
        },
        {
            name: "New Zealand",
            imageUrl: "https://images.unsplash.com/photo-1469521669194-babbdf90db95?auto=format&fit=crop&w=600&q=80",
            description: "Breathtaking landscapes, mountains, and adventure awaits."
        }
    ]
};

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsContainer = document.getElementById('resultsContainer');

function displayResults(results) {
    resultsContainer.innerHTML = '';
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; font-size: 1.2rem;">No recommendations found for your search. Try searching for "beach", "temple", or "country".</p>';
        return;
    }

    results.forEach(item => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        
        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
        `;
        
        resultsContainer.appendChild(card);
    });
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    let results = [];

    if (query.includes('beach')) {
        results = results.concat(recommendationsData.beaches);
    }
    if (query.includes('temple')) {
        results = results.concat(recommendationsData.temples);
    }
    // Simple logic: if they search for "country" or specific countries in our list
    if (query.includes('country') || query.includes('countries') || query.includes('italy') || query.includes('new zealand')) {
        results = results.concat(recommendationsData.countries);
    }

    displayResults(results);
}

function handleClear() {
    searchInput.value = '';
    resultsContainer.innerHTML = '';
}

// Initial state
if (searchBtn && clearBtn) {
    searchBtn.addEventListener('click', handleSearch);
    clearBtn.addEventListener('click', handleClear);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}
