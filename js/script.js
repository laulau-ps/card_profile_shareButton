const toggleBtn = document.getElementById('toggle-btn');
const cardContent = document.getElementById('card-content');

toggleBtn.addEventListener('click', () => {
    cardContent.classList.toggle('active');
});