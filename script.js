const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const directionOptions = document.querySelectorAll('.direction-option');
const selectedDirectionInput = document.getElementById('selectedDirection');
const registrationForm = document.getElementById('registrationForm');
const faqItems = document.querySelectorAll('.faq-item');
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    menuToggle.classList.toggle('active');
});
directionOptions.forEach(option => {
    option.addEventListener('click', () => {
        directionOptions.forEach(opt => {
            opt.classList.remove('selected');
        });
        option.classList.add('selected');
        selectedDirectionInput.value = option.dataset.value;
    });
});

// ===== КАЛЕНДАРЬ - ПОДСВЕТКА ТЕКУЩЕГО ДНЯ =====
(function() {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Проверяем, что сейчас апрель 2026
    if (currentYear === 2026 && currentMonth === 3) { // Апрель = 3 (0 - январь)
        const dayElements = document.querySelectorAll('.calendar-cell[data-day]');
        dayElements.forEach(el => {
            if (parseInt(el.dataset.day) === currentDay) {
                el.classList.add('current');
            }
        });
    }
})();

document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('promoVideo');
    const playBtn = document.getElementById('simplePlayBtn');
    const overlay = document.querySelector('.simple-video-overlay');
    if (video && playBtn && overlay) {
        console.log('🎬 Видео элементы найдены');
        playBtn.addEventListener('click', function() {
            console.log('Нажата кнопка воспроизведения');
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 300);
            video.play().catch(function(error) {
                console.log('Автовоспроизведение заблокировано, включаем контролы');
                video.controls = true;
            });
        });
        video.addEventListener('pause', function() {
            overlay.style.display = 'flex';
            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 10);
            playBtn.innerHTML = '<i class="fas fa-play"></i> Продолжить просмотр';
        });
        video.addEventListener('ended', function() {
            overlay.style.display = 'flex';
            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 10);
            playBtn.innerHTML = '<i class="fas fa-redo"></i> Посмотреть снова';
        });
        video.addEventListener('error', function() {
            console.error('Ошибка загрузки видео');
            playBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Видео недоступно';
            playBtn.style.background = '#ff6b6b';
            playBtn.style.color = 'white';
            playBtn.disabled = true;
        });
        video.addEventListener('canplay', function() {
            console.log('✅ Видео загружено и готово к воспроизведению');
        });
    } else {
        console.error('❌ Не все видео элементы найдены');
    }
});
registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        university: document.getElementById('university').value.trim(),
        course: document.getElementById('course').value,
        direction: selectedDirectionInput.value,
        portfolio: document.getElementById('portfolio').value.trim()
    };
    let isValid = true;
    const errors = [];
    if (!formData.fullName) {
        errors.push('Введите имя и фамилию');
        isValid = false;
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.push('Введите корректный email');
        isValid = false;
    }
    if (!formData.university) {
        errors.push('Введите название учебного заведения');
        isValid = false;
    }
    if (!formData.course) {
        errors.push('Выберите курс');
        isValid = false;
    }
    if (!formData.direction) {
        errors.push('Выберите направление участия');
        isValid = false;
    }
    if (errors.length > 0) {
        alert(errors.join('\n'));
        return;
    }
    showSuccessMessage();
});
function showSuccessMessage() {
    const message = `✅ Заявка успешно отправлена!\n\nНа ваш email отправлено письмо с подтверждением.\nДальнейшие инструкции вы получите в течение 24 часов.`;
    alert(message);
    registrationForm.reset();
    directionOptions.forEach(opt => opt.classList.remove('selected'));
    selectedDirectionInput.value = '';
}
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);
document.querySelectorAll('.feature, .direction-card, .prize-card, .visual-card').forEach(el => {
    observer.observe(el);
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    answer.style.display = 'none';
    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.querySelector('.faq-answer').style.display = 'none';
                otherItem.classList.remove('active');
            }
        });
        if (answer.style.display === 'none') {
            answer.style.display = 'block';
            item.classList.add('active');
        } else {
            answer.style.display = 'none';
            item.classList.remove('active');
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const videoPoster = document.getElementById('videoPoster');
    const videoPlayer = document.getElementById('videoPlayer');
    const playButton = document.getElementById('playVideoButton');
    const backButton = document.getElementById('backToPoster');
    const videoElement = document.querySelector('.promo-video');
    if (playButton && videoPoster && videoPlayer) {
        playButton.addEventListener('click', function() {
            videoPoster.classList.add('hidden');
            setTimeout(() => {
                videoPoster.style.display = 'none';
            }, 500);
            videoPlayer.style.display = 'block';
            setTimeout(() => {
                videoPlayer.classList.add('visible');
            }, 10);
            setTimeout(() => {
                if (videoElement) {
                    videoElement.play().catch(e => {
                        console.log('Автозапуск видео заблокирован браузером');
                    });
                }
            }, 300);
            console.log('🎬 Пользователь начал просмотр промо-видео');
        });
        if (backButton) {
            backButton.addEventListener('click', function() {
                if (videoElement) {
                    videoElement.pause();
                }
                videoPlayer.classList.remove('visible');
                setTimeout(() => {
                    videoPlayer.style.display = 'none';
                }, 500);
                videoPoster.style.display = 'flex';
                setTimeout(() => {
                    videoPoster.classList.remove('hidden');
                }, 10);
                console.log('🔙 Пользователь вернулся к постеру');
            });
        }
        videoPlayer.addEventListener('click', function(e) {
            if (e.target === this) {
                backButton.click();
            }
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && videoPlayer.classList.contains('visible')) {
                backButton.click();
            }
        });
    }
    if (videoElement) {
        videoElement.addEventListener('error', function() {
            console.warn('⚠️ Видеофайл не найден');
            const errorMsg = document.createElement('div');
            errorMsg.className = 'video-error';
            errorMsg.innerHTML = `
                <div class="error-content">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h4>Видео временно недоступно</h4>
                    <p>Приносим извинения за неудобства. Следите за обновлениями на сайте.</p>
                    <button onclick="location.reload()" class="secondary-button">
                        <i class="fas fa-redo"></i>
                        Обновить страницу
                    </button>
                </div>
            `;
            videoPlayer.appendChild(errorMsg);
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    if (faqItems[0]) {
        faqItems[0].querySelector('.faq-answer').style.display = 'block';
        faqItems[0].classList.add('active');
    }
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent.replace('+', ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
                if (stat.textContent.includes('+')) {
                    stat.textContent = Math.floor(current) + '+';
                } else {
                    stat.textContent = Math.floor(current);
                }
            } else {
                if (stat.textContent.includes('+')) {
                    stat.textContent = Math.floor(current) + '+';
                } else {
                    stat.textContent = Math.floor(current);
                }
            }
        }, 16);
    });
});

// ===== КАЛЕНДАРЬ - КЛИК ПО ДНЯМ =====
document.querySelectorAll('.calendar-cell[data-day]').forEach(cell => {
    cell.addEventListener('click', function() {
        const day = this.dataset.day;
        let message = '';
        
        if (day >= 1 && day <= 9) {
            message = `Обычный день: ${day} апреля`;
        } else if (day == 10) {
            message = '📝 Последний день регистрации! Успей подать заявку';
        } else if (day == 15) {
            message = '✅ Завершение отборочного этапа';
        } else if (day == 20) {
            message = '🎯 Завершение полуфинала';
        } else if (day == 25) {
            message = '🏆 ФИНАЛ! Главный день чемпионата';
        } else {
            message = `${day} апреля 2026`;
        }
        
        alert(message);
    });
});