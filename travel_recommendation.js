const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const conditionInput = document.getElementById('conditionInput');
const resultContainer = document.getElementById('recommendation-container');

function searchCondition() {
    const input = conditionInput.value.toLowerCase();
    resultContainer.innerHTML = ''; // Clear previous results

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            // Find if the input matches 'beach', 'temple', or 'country'
            if (input.includes('beach')) {
                displayResults(data.beaches);
            } else if (input.includes('temple')) {
                displayResults(data.temples);
            } else if (input.includes('australia') || input.includes('japan') || input.includes('brazil')) {
                // If it's a specific country, show its cities
                const country = data.countries.find(c => c.name.toLowerCase().includes(input));
                if (country) displayResults(country.cities);
            } else {
                resultContainer.innerHTML = '<p>No results found. Try "beach", "temple", or a country.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function displayResults(results) {
    results.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('result-card');
        div.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
        `;
        resultContainer.appendChild(div);
    });
}

function clearResults() {
    conditionInput.value = '';
    resultContainer.innerHTML = '';
}

btnSearch.addEventListener('click', searchCondition);
btnClear.addEventListener('click', clearResults);