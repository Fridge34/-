document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const burger = document.getElementById('burgerMenu');
    const nav = document.getElementById('mainNav');
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }

    // Анимация скролла
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    fadeElements.forEach(el => observer.observe(el));

    // Активная ссылка меню
    const currentLocation = window.location.pathname;
    document.querySelectorAll('.nav-list a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentLocation.split('/').pop() ||
            (currentLocation.endsWith('/') && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // ========== 1. КЛИКАБЕЛЬНЫЕ КАРТОЧКИ ОБЪЕКТОВ (portfolio.html) ==========
    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            // Не срабатывает, если клик по вложенной ссылке
            if (e.target.tagName === 'A') return;
            const title = card.querySelector('h3')?.innerText || 'Объект';
            const price = card.querySelector('strong')?.innerText || 'цена не указана';
            alert(`🏠 ${title}\n💰 ${price}\n(подробности появятся в ближайшее время)`);
        });
    });

    // ========== 2. КЛИКАБЕЛЬНЫЕ КАРТОЧКИ БЛОГА (blog.html) ==========
  //  document.querySelectorAll('.blog-card').forEach(card => {
  //      card.style.cursor = 'pointer';
  //      card.addEventListener('click', () => {
  //          const link = card.querySelector('.read-more');
  //          if (link && link.href) {
  //              window.location.href = link.href;
  //          }
  //      });
  //  });

    // ========== 3. КЛИКАБЕЛЬНЫЕ ПРЕИМУЩЕСТВА НА ГЛАВНОЙ (index.html) ==========
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            window.location.href = 'services.html';
        });
    });

    // ========== 4. КЛИКАБЕЛЬНЫЕ КАРТОЧКИ КОМАНДЫ (about.html) ==========
    document.querySelectorAll('.team-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const name = card.querySelector('h3')?.innerText || 'Сотрудник';
            const role = card.querySelector('p')?.innerText || '';
            alert(`👤 ${name}\n💼 ${role}`);
        });
    });

    // ========== 5. FAQ (services.html) – раскрытие ответа ==========
    document.querySelectorAll('.faq-item h3').forEach(question => {
        question.style.cursor = 'pointer';
        const answer = question.nextElementSibling;
        if (answer && answer.tagName === 'P') {
            answer.style.display = 'none'; // скрываем ответ по умолчанию
            question.addEventListener('click', () => {
                answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
            });
        }
    });

    // ========== 6. КОНТАКТНАЯ ФОРМА (contact.html) ==========
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[placeholder="Ваше имя"]')?.value.trim();
            const email = contactForm.querySelector('input[placeholder="Email"]')?.value.trim();
            if (!name || !email) {
                alert('❌ Пожалуйста, заполните имя и email.');
                return;
            }
            alert(`✅ Спасибо, ${name}! Мы свяжемся с вами в ближайшее время.`);
            contactForm.reset();
        });
    }

    // ========== 7. ДЕЛАЕМ ТЕЛЕФОН И EMAIL КЛИКАБЕЛЬНЫМИ (contact.html) ==========
    const phoneElement = document.querySelector('.contact-info p:nth-of-type(1)');
    if (phoneElement && phoneElement.innerText.includes('+7')) {
        const phoneText = phoneElement.innerText.replace('📞 ', '');
        phoneElement.innerHTML = `📞 <a href="tel:${phoneText.replace(/\s/g, '')}" style="color: var(--accent); text-decoration: none;">${phoneText}</a>`;
    }
    const emailElement = document.querySelector('.contact-info p:nth-of-type(2)');
    if (emailElement && emailElement.innerText.includes('@')) {
        const emailText = emailElement.innerText.replace('📧 ', '');
        emailElement.innerHTML = `📧 <a href="mailto:${emailText}" style="color: var(--accent); text-decoration: none;">${emailText}</a>`;
    }

    // ========== 8. ДОБАВЛЯЕМ ВИЗУАЛЬНЫЙ ЭФФЕКТ ДЛЯ glass-ЭЛЕМЕНТОВ ==========
    document.querySelectorAll('.glass').forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transform = 'translateY(-3px)';
            el.style.transition = 'all 0.2s ease';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translateY(0)';
        });
    });
});