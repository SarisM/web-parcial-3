export default function getAllProducts() {
    return fetch('https://fakestoreapi.com/products?limit=20')
        .then(response => response.json())
        .then((data) => data.results)
        .catch(error => {
            console.error('Error fetching products:', error);
            throw error;
        });
}