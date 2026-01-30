const menu = document.getElementById('menu')
const link = document.querySelector('.linknav');

menu.addEventListener('click', (e) => {
    link.classList.toggle('active')
    e.stopPropagation();
});
window.addEventListener('click', (e) => {
    if (link.classList.contains('active') && !link.contains(e.target)) {
        link.classList.remove('active');
    }
});

const cards = document.querySelectorAll('.b-s');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()      
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });
});