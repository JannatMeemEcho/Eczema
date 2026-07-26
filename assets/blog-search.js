function blogSearch(){
    const blogSearch = document.querySelector('.blog-search');
    if (!blogSearch) return;

    const searchInput = blogSearch.querySelector('.blog-search__container input[type="text"]');
    const searchResults = blogSearch.querySelector('.blog-search__results');
    const searchResultsContainer = blogSearch.querySelector('.blog-search__result-container');
    const emptyResults = blogSearch.querySelector('.blog-search__empty-results');
    const predictiveSearch = blogSearch.querySelector('predictive-search');
    const closeButton = blogSearch.querySelector('.blog-search__close-button');
    
    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!blogSearch.contains(e.target)) {
            searchResultsContainer.classList.remove('visible');
        }
    });

    closeButton.addEventListener('click', () => {
        searchResultsContainer.classList.remove('visible');
    });

    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('click', () => {
        blogSearch.scrollIntoView({ behavior: 'smooth', block: 'start' });
        searchResultsContainer.classList.add('visible');
    });

    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.trim();

        if (!searchTerm.length) {
            searchResults.innerHTML = '';
            return;
        }

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const url = `/search/suggest.json?q=${encodeURIComponent(searchTerm)}&resources[type]=article&resources[limit]=6`;
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    console.log('Predictive results:', data.resources.results.articles.length, data.resources.results);
                    if (data.resources.results.articles.length > 0) {
                        console.log('Predictive results:', data);
                        emptyResults.classList.add("hidden");
                        predictiveSearch.classList.remove("hidden");
                    } else {
                        console.log('No predictive results');
                        emptyResults.classList.remove("hidden");
                        predictiveSearch.classList.add("hidden");
                    }
                    predictiveSearch.innerHTML = data.resources.results.articles.map(article => `
                        <div class="blog-search__result-item">
                            <a href="${article.url}">
                                <div class="blog-search__result-item-image">
                                    <img src="${article.image}&width=400&height=300&crop=center" alt="${article.title}">
                                </div>
                                <div class="blog-search__result-item-title">${article.title}</div>
                                <div class="blog-search__result-item-date">${new Date(article.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                            </a>
                        </div>
                    `).join('');

                    requestAnimationFrame(() => {
                        predictiveSearch.querySelectorAll('.blog-search__result-item').forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, 200);
                        });
                    });
                    
                })
                .catch(err => {
                    console.error('Predictive search error:', err);
                });
        }, 200);
    });
}

document.addEventListener('DOMContentLoaded', blogSearch);