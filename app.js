// Celebrity data
const celebrities = [
    {
        "name": "Леонардо Ді Капріо",
        "category": "Актор",
        "options": ["Леонардо Ді Капріо", "Бред Пітт", "Меттью Макконахі", "Том Круз"],
        "image_url": "https://pplx-res.cloudinary.com/image/upload/v1748615664/pplx_project_search_images/5199a4bb4c878d5f1cbefb8871e11fe0fad3b790.jpg"
    },
    {
        "name": "Анджеліна Джолі",
        "category": "Акторка",
        "options": ["Анджеліна Джолі", "Дженніфер Еністон", "Скарлетт Йоганссон", "Меріл Стріп"],
        "image_url": "https://pplx-res.cloudinary.com/image/upload/v1748681797/pplx_project_search_images/4fe46ba1859696d89245da0651525e9e13b6008b.jpg"
    },
    {
        "name": "Джонні Депп",
        "category": "Актор",
        "options": ["Джонні Депп", "Орландо Блум", "Колін Ферт", "Х'ю Джекман"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Джонні+Депп"
    },
    {
        "name": "Кейт Вінслет",
        "category": "Акторка",
        "options": ["Кейт Вінслет", "Кейт Бланшетт", "Наталі Портман", "Енн Гетевей"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Кейт+Вінслет"
    },
    {
        "name": "Різ Візерспун",
        "category": "Акторка",
        "options": ["Різ Візерспун", "Джулія Робертс", "Едді Фалко", "Емма Стоун"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Різ+Візерспун"
    },
    {
        "name": "Майкл Джексон",
        "category": "Співак",
        "options": ["Майкл Джексон", "Принс", "Джастін Тімберлейк", "Бруно Марс"],
        "image_url": "https://pplx-res.cloudinary.com/image/upload/v1748681796/pplx_project_search_images/d7dd9356847e8e4320876ef6e13ef626de6f8201.jpg"
    },
    {
        "name": "Мадонна",
        "category": "Співачка",
        "options": ["Мадонна", "Шер", "Сінді Лопер", "Віітні Х'юстон"],
        "image_url": "https://pplx-res.cloudinary.com/image/upload/v1748681796/pplx_project_search_images/f6e4a34b4dadb4996009c585a89de77a4f60d010.jpg"
    },
    {
        "name": "Фредді Меркьюрі",
        "category": "Співак",
        "options": ["Фредді Меркьюрі", "Девід Боуї", "Елтон Джон", "Род Стюарт"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Фредді+Меркьюрі"
    },
    {
        "name": "Бейонсе",
        "category": "Співачка",
        "options": ["Бейонсе", "Ріанна", "Алісія Кіз", "Дженніфер Лопес"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Бейонсе"
    },
    {
        "name": "Елвіс Преслі",
        "category": "Співак",
        "options": ["Елвіс Преслі", "Чак Беррі", "Литтл Річард", "Джеррі Лі Льюїс"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Елвіс+Преслі"
    },
    {
        "name": "Тейлор Свіфт",
        "category": "Співачка",
        "options": ["Тейлор Свіфт", "Аріана Гранде", "Селена Гомес", "Деймі Ловато"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Тейлор+Свіфт"
    },
    {
        "name": "Леді Гага",
        "category": "Співачка",
        "options": ["Леді Гага", "Кеті Перрі", "П'їнк", "Адель"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Леді+Гага"
    },
    {
        "name": "Кріштіану Роналду",
        "category": "Футболіст",
        "options": ["Кріштіану Роналду", "Ліонель Мессі", "Неймар", "Кіліан Мбаппе"],
        "image_url": "https://pplx-res.cloudinary.com/image/upload/v1748681796/pplx_project_search_images/fdcd8c180f039382a4faec5cbf9e1d1454569a69.jpg"
    },
    {
        "name": "Ліонель Мессі",
        "category": "Футболіст",
        "options": ["Ліонель Мессі", "Кріштіану Роналду", "Неймар", "Лука Модрич"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Ліонель+Мессі"
    },
    {
        "name": "Леброн Джеймс",
        "category": "Баскетболіст",
        "options": ["Леброн Джеймс", "Майкл Джордан", "Коббі Брайант", "Стівен Каррі"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Леброн+Джеймс"
    },
    {
        "name": "Майкл Джордан",
        "category": "Баскетболіст",
        "options": ["Майкл Джордан", "Леброн Джеймс", "Коббі Брайант", "Шакіл О'Ніл"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Майкл+Джордан"
    },
    {
        "name": "Серена Вільямс",
        "category": "Тенісистка",
        "options": ["Серена Вільямс", "Венус Вільямс", "Марія Шарапова", "Стефі Граф"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Серена+Вільямс"
    },
    {
        "name": "Роджер Федерер",
        "category": "Тенісист",
        "options": ["Роджер Федерер", "Рафаель Надаль", "Новак Джокович", "Енді Маррей"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Роджер+Федерер"
    },
    {
        "name": "Усейн Болт",
        "category": "Легкоатлет",
        "options": ["Усейн Болт", "Карл Льюїс", "Майкл Джонсон", "Мо Фарах"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Усейн+Болт"
    },
    {
        "name": "Стівен Спілберг",
        "category": "Режисер",
        "options": ["Стівен Спілберг", "Мартін Скорсезе", "Квентін Тарантіно", "Крістофер Нолан"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Стівен+Спілберг"
    },
    {
        "name": "Квентін Тарантіно",
        "category": "Режисер",
        "options": ["Квентін Тарантіно", "Мартін Скорсезе", "Кристофер Нолан", "Ридлі Скотт"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Квентін+Тарантіно"
    },
    {
        "name": "Мартін Скорсезе",
        "category": "Режисер",
        "options": ["Мартін Скорсезе", "Френсіс Форд Коппола", "Стівен Спілберг", "Роберт Де Ніро"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Мартін+Скорсезе"
    },
    {
        "name": "Джамала",
        "category": "Співачка",
        "options": ["Джамала", "Тіна Кароль", "Ані Лорак", "Світлана Лобода"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Джамала"
    },
    {
        "name": "Юлія Саніна",
        "category": "Співачка",
        "options": ["Юлія Саніна", "Тіна Кароль", "Джамала", "Світлана Лобода"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Юлія+Саніна"
    },
    {
        "name": "Тіна Кароль",
        "category": "Співачка",
        "options": ["Тіна Кароль", "Джамала", "Юлія Саніна", "Ані Лорак"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Тіна+Кароль"
    },
    {
        "name": "Опра Вінфрі",
        "category": "Телеведуча",
        "options": ["Опра Вінфрі", "Еллен Дедженерес", "Барбара Волтерс", "Вупі Голдберг"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Опра+Вінфрі"
    },
    {
        "name": "Білл Гейтс",
        "category": "Підприємець",
        "options": ["Білл Гейтс", "Стів Джобс", "Марк Цукерберг", "Ілон Маск"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Білл+Гейтс"
    },
    {
        "name": "Ілон Маск",
        "category": "Підприємець",
        "options": ["Ілон Маск", "Джефф Безос", "Білл Гейтс", "Марк Цукерберг"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Ілон+Маск"
    },
    {
        "name": "Альберт Ейнштейн",
        "category": "Науковець",
        "options": ["Альберт Ейнштейн", "Ісак Ньютон", "Чарльз Дарвін", "Стівен Гокінг"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Альберт+Ейнштейн"
    },
    {
        "name": "Нельсон Мандела",
        "category": "Політик",
        "options": ["Нельсон Мандела", "Мартін Лютер Кінг", "Ганді", "Джон Кеннеді"],
        "image_url": "https://via.placeholder.com/300x300/0057b7/ffffff?text=Нельсон+Мандела"
    }
];

// Game state
let gameState = {
    currentQuestionIndex: 0,
    questions: [],
    currentQuestion: null,
    isAnswering: false
};

// DOM elements
const homeScreen = document.getElementById('home-screen');
const gameScreen = document.getElementById('game-screen');
const victoryScreen = document.getElementById('victory-screen');
const defeatScreen = document.getElementById('defeat-screen');
const startGameBtn = document.getElementById('start-game-btn');
const playAgainVictoryBtn = document.getElementById('play-again-victory-btn');
const playAgainDefeatBtn = document.getElementById('play-again-defeat-btn');
const currentQuestionSpan = document.getElementById('current-question');
const celebrityImage = document.getElementById('celebrity-image');
const optionButtons = document.querySelectorAll('.option-btn');
const progressFill = document.querySelector('.progress-fill');
const correctAnswerSpan = document.getElementById('correct-answer');

// Utility functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function showScreen(screenToShow) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    screenToShow.classList.add('active');
}

function generateQuestions() {
    // Shuffle celebrities and take first 10
    const shuffledCelebrities = shuffleArray(celebrities);
    return shuffledCelebrities.slice(0, 10);
}

function updateProgress() {
    const progress = ((gameState.currentQuestionIndex + 1) / 10) * 100;
    progressFill.style.width = `${progress}%`;
    currentQuestionSpan.textContent = gameState.currentQuestionIndex + 1;
}

function createFallbackImage(name) {
    return `https://via.placeholder.com/300x300/0057b7/ffffff?text=${encodeURIComponent(name)}`;
}

function loadQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        showVictory();
        return;
    }

    const question = gameState.questions[gameState.currentQuestionIndex];
    gameState.currentQuestion = question;
    gameState.isAnswering = false;

    // Update progress
    updateProgress();

    // Set image with better error handling
    celebrityImage.classList.add('loading');
    celebrityImage.onload = function() {
        this.classList.remove('loading');
    };
    celebrityImage.onerror = function() {
        this.src = createFallbackImage(question.name);
        this.classList.remove('loading');
    };
    celebrityImage.src = question.image_url;
    celebrityImage.alt = question.name;

    // Shuffle options
    const shuffledOptions = shuffleArray(question.options);

    // Set option buttons
    optionButtons.forEach((btn, index) => {
        btn.textContent = shuffledOptions[index];
        btn.className = 'option-btn';
        btn.disabled = false;
        btn.onclick = () => selectAnswer(shuffledOptions[index]);
    });
}

function selectAnswer(selectedAnswer) {
    if (gameState.isAnswering) return;
    
    gameState.isAnswering = true;
    const correctAnswer = gameState.currentQuestion.name;
    const isCorrect = selectedAnswer === correctAnswer;

    // Show correct/incorrect states
    optionButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctAnswer) {
            btn.classList.add('correct');
        } else if (btn.textContent === selectedAnswer && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    setTimeout(() => {
        if (isCorrect) {
            gameState.currentQuestionIndex++;
            loadQuestion();
        } else {
            showDefeat(correctAnswer);
        }
    }, 1500);
}

function startGame() {
    gameState.currentQuestionIndex = 0;
    gameState.questions = generateQuestions();
    gameState.currentQuestion = null;
    gameState.isAnswering = false;
    
    showScreen(gameScreen);
    loadQuestion();
}

function showVictory() {
    showScreen(victoryScreen);
}

function showDefeat(correctAnswer) {
    correctAnswerSpan.textContent = correctAnswer;
    showScreen(defeatScreen);
}

function goHome() {
    showScreen(homeScreen);
}

// Event listeners
startGameBtn.addEventListener('click', startGame);
playAgainVictoryBtn.addEventListener('click', startGame);
playAgainDefeatBtn.addEventListener('click', startGame);

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (gameScreen.classList.contains('active') && !gameState.isAnswering) {
        const key = event.key;
        if (key >= '1' && key <= '4') {
            const buttonIndex = parseInt(key) - 1;
            if (buttonIndex < optionButtons.length) {
                optionButtons[buttonIndex].click();
            }
        }
    }
    
    // Start game with Enter key on home screen
    if (homeScreen.classList.contains('active') && event.key === 'Enter') {
        startGameBtn.click();
    }
    
    // Restart game with Enter key on victory/defeat screens
    if (victoryScreen.classList.contains('active') && event.key === 'Enter') {
        playAgainVictoryBtn.click();
    }
    
    if (defeatScreen.classList.contains('active') && event.key === 'Enter') {
        playAgainDefeatBtn.click();
    }
});

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    showScreen(homeScreen);
});