import { cubes } from './data.js';

const container = document.getElementById('product-container');

cubes.forEach(cube => {

    const card = document.createElement('div');
    card.classList.add('product-card');

    if (cube.sold) {
        card.classList.add('sold');
    }

    card.innerHTML = `
    ${cube.sold ? `<div class="sold-badge">SOLD</div>` : ""}

    <img
        src="${cube.image}"
        alt="${cube.name}"
        class="product-image"
    />

    <div class="product-content">
        <h2 class="product-title">${cube.name}</h2>

        <p class="product-description">
            ${cube.description}
        </p>

        <div class="product-price">
            ${cube.price}
        </div>
    </div>
`;

    container.appendChild(card);
});

// MODAL ELEMENTS

const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementById('close-modal');

// ADD CLICK EVENT TO ALL PRODUCT IMAGES

document.addEventListener('click', (event) => {

    if (event.target.classList.contains('product-image')) {

        modalImage.src = event.target.src;

        modal.classList.remove('hidden');
    }
});

// CLOSE MODAL

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// CLOSE WHEN CLICKING BACKGROUND

modal.addEventListener('click', (event) => {

    if (event.target === modal) {
        modal.classList.add('hidden');
    }
});

// ESC KEY SUPPORT

document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
        modal.classList.add('hidden');
    }
});