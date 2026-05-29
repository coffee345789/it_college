document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.menu-card');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Зміна активного класу на кнопках
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Логіка фільтрації
            const filterValue = button.getAttribute('data-filter');

            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === cardCategory) {
                    // Показуємо картку (додаємо плавний ефект появи)
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    // Приховуємо картку
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    card.style.display = 'none';
                }
            });
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('bookingModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const bookingForm = document.getElementById('bookingForm');

    // Відкрити модалку
    openBtn.addEventListener('click', () => {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Забороняє скролити сторінку під модалкою
    });

    // Закрити модалку через хрестик
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Повертає скрол сторінки
    });

    // Закрити модалку, якщо клікнули на темний фон поза формою
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // Обробка відправки форми
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Запобігає перезавантаженню сторінки

        const name = document.getElementById('clientName').value;
        const date = document.getElementById('bookingDate').value;
        const time = document.getElementById('bookingTime').value;

        // Повідомлення про успіх
        alert(`Дякуємо, ${name}! Столик успішно заброньовано на ${date} о ${time}. Чекаємо на тебе!`);

        // Очищення та закриття форми
        bookingForm.reset();
        modal.classList.remove('open');
        document.body.style.overflow = '';
    });
});