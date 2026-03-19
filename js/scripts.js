import { reviews } from './reviews.js';

const navElement = document.querySelector('#navWrapper');
const btnElement = document.querySelector('#theButton');

if (btnElement && navElement) {
    btnElement.addEventListener('click', () =>{
        btnElement.classList.toggle('open');
        navElement.classList.toggle('open');
    });
}

// Display reviews
const cardsContainer = document.getElementById('cards');

reviews.forEach(review => {
    const reviewCard = document.createElement('div');
    reviewCard.classList.add('review-card');
    
    const stars = '⭐'.repeat(review.rating);
    
    reviewCard.innerHTML = `
        <div class="review-stars">${stars}</div>
        <p class="review-comment">"${review.comment}"</p>
        <p class="review-name">- ${review.name}</p>
    `;
    
    cardsContainer.appendChild(reviewCard);
});