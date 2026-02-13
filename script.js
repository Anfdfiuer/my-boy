const gifs = [
            { id: '11246632764297512466', text: 'Will you be my Valentine?' }, // Оригинал
            { id: '14793935792466690001', text: 'Are you sure? 🥺' }, // Грустный
            { id: '9149140573733274617', text: 'Please? 💕' }, // Умоляющий
            { id: '5083449416197192189', text: 'Last chance! 😭' }, // Последний шанс
            { id: '14956677997990217471', text: 'OK you leave me no choice... 💖' } // Финальный
        ];

const finalYesGif = { 
    id: '3776153790889556280', // Счастливая гифка
    text: 'Yay! Happy Valentine\'s Day! 💖🎉' 
};

let currentStep = 0;
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const gifContainer = document.getElementById('gifContainer');
const mainText = document.getElementById('mainText');
const mainContainer = document.getElementById('mainContainer');
const finalMessage = document.getElementById('finalMessage');
const finalGifContainer = document.getElementById('finalGifContainer');
const finalText = document.getElementById('finalText');
        
        // Функция для обновления гифки Tenor
function updateTenorGif(postId, container = gifContainer, targetId = 'tenorGif') {
    const oldGifDiv = document.getElementById(targetId);
    const oldScript = document.querySelector('script[src="https://tenor.com/embed.js"]');
            
    if (oldGifDiv) oldGifDiv.remove();
    if (oldScript) oldScript.remove();
            
    const newGifDiv = document.createElement('div');
    newGifDiv.id = targetId;
    newGifDiv.className = 'tenor-gif-embed';
    newGifDiv.setAttribute('data-postid', postId);
    newGifDiv.setAttribute('data-share-method', 'host');
    newGifDiv.setAttribute('data-aspect-ratio', '1.23333');
    newGifDiv.setAttribute('data-width', '100%');
            
            // Добавляем ссылки
    newGifDiv.innerHTML = `<a href="https://tenor.com/view/cute-gif-${postId}">Cute Sticker</a> from <a href="https://tenor.com/search/cute-stickers">Cute Stickers</a>`;
            
            // Добавляем новый div в контейнер
    container.appendChild(newGifDiv);
            
            // Создаем и добавляем новый скрипт Tenor
    const newScript = document.createElement('script');
    newScript.type = 'text/javascript';
    newScript.async = true;
    newScript.src = 'https://tenor.com/embed.js';
    document.body.appendChild(newScript);
}

        // Обработчик для кнопки No
noBtn.addEventListener('click', () => {
    if (currentStep < gifs.length - 1) {
                // Переходим на следующий шаг
        currentStep++;
                
                // Обновляем гифку
        updateTenorGif(gifs[currentStep].id);
                
                // Обновляем текст
        mainText.textContent = gifs[currentStep].text;
                
                // Увеличиваем кнопку Yes
        const currentScale = 1 + (currentStep * 0.3); // 1.3, 1.6, 1.9, 2.2
        yesBtn.style.transform = `scale(${currentScale})`;
        yesBtn.style.padding = `${15 * currentScale}px ${40 * currentScale}px`;
        yesBtn.style.fontSize = `${2 * currentScale}rem`;
        yesBtn.style.zIndex = '1000';
                
                // Делаем кнопку No меньше с каждым нажатием
        noBtn.style.transform = `scale(${1 - (currentStep * 0.15)})`;
        noBtn.style.opacity = `${1 - (currentStep * 0.2)}`;
                
                // На последнем шаге скрываем кнопку No
        if (currentStep === gifs.length - 1) {
            noBtn.style.display = 'none';
        }
    }
});

        // Обработчик для кнопки Yes
yesBtn.addEventListener('click', () => {
    // Скрываем основной контейнер
    mainContainer.style.opacity = '0';
    
    setTimeout(() => {
        mainContainer.style.display = 'none';
        
        // Показываем финальное сообщение
        finalMessage.classList.add('show');
        
        // Устанавливаем финальный текст
        finalText.textContent = finalYesGif.text;
        
        // Загружаем финальную гифку
        updateTenorGif(finalYesGif.id, finalGifContainer, 'finalTenorGif');
    }, 500);
});

        // Добавляем эффект для кнопки No - она убегает от курсора (пасхалка)
noBtn.addEventListener('mouseover', (e) => {
    if (currentStep < gifs.length - 1) {
        const randomX = Math.random() * 100 - 50;
        const randomY = Math.random() * 100 - 50;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(${1 - (currentStep * 0.15)})`;
                
                // Возвращаем на место через 0.5 секунды
        setTimeout(() => {
                noBtn.style.transform = `scale(${1 - (currentStep * 0.15)})`;
        }, 500);
    }
});

function centerContent() {
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    
    // Дополнительная корректировка для очень высоких экранов
    if (vh > vw * 1.5) {
        // Очень высокие экраны (типа iPhone)
        document.querySelector('.container').style.justifyContent = 'center';
    }
}

window.addEventListener('resize', centerContent);
window.addEventListener('load', centerContent);

// Вызываем сразу
centerContent();

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (!isTouchDevice) {
    // Только для мышей оставляем эффект убегания
    noBtn.addEventListener('mouseover', (e) => {
        if (currentStep < gifs.length - 1) {
            const randomX = Math.random() * 100 - 50;
            const randomY = Math.random() * 100 - 50;
            noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(${1 - (currentStep * 0.15)})`;
            
            setTimeout(() => {
                noBtn.style.transform = `scale(${1 - (currentStep * 0.15)})`;
            }, 500);
        }
    });
}