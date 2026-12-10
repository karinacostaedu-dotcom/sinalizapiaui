// ===================================
// DADOS DO ESTUDANTE
// ===================================

let student = JSON.parse(localStorage.getItem("sinalizaStudent")) || {
    points: 0,
    courses: [],
    challenges: [],
    completedLessons: [],
    gameCorrect: 0
};

function saveStudent() {
    localStorage.setItem("sinalizaStudent", JSON.stringify(student));
}


// ===================================
// NAVEGAÇÃO DO DASHBOARD
// ===================================

const menuItems = document.querySelectorAll(".menu-item[data-section]");
const sections = document.querySelectorAll(".page-section");

function openSection(sectionName) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    menuItems.forEach(item => {
        item.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionName);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    const selectedMenu = document.querySelector(
        `.menu-item[data-section="${sectionName}"]`
    );

    if (selectedMenu) {
        selectedMenu.classList.add("active");
    }

    document.getElementById("sidebar").classList.remove("open");

    window.scrollTo(0, 0);

    updateDashboard();
}

menuItems.forEach(item => {

    item.addEventListener("click", function(event) {

        event.preventDefault();

        openSection(this.dataset.section);

    });

});

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", function() {

        openSection(this.dataset.go);

    });

});


// MENU MOBILE

document.getElementById("menuToggle").addEventListener("click", () => {

    document.getElementById("sidebar").classList.toggle("open");

});


// ===================================
// ATUALIZAR INFORMAÇÕES
// ===================================

function updateDashboard() {

    document.getElementById("coursesCount").textContent =
        student.courses.length;

    document.getElementById("pointsCount").textContent =
        student.points;

    document.getElementById("challengesCount").textContent =
        student.challenges.length;

    document.getElementById("certificatesCount").textContent =
        student.courses.includes(1) ? 1 : 0;

    document.getElementById("profilePoints").textContent =
        student.points;

    document.getElementById("profileCourses").textContent =
        student.courses.length;

    document.getElementById("profileChallenges").textContent =
        student.challenges.length;

    const totalLessons = 6;

    const progress = Math.min(
        100,
        Math.round(
            student.completedLessons.length / totalLessons * 100
        )
    );

    document.getElementById("progressPercent").textContent =
        progress + "%";

    document.getElementById("progressFill").style.width =
        progress + "%";

}


// ===================================
// MINI CURSOS
// ===================================

const courseData = [

    {
        id: 1,
        title: "Introdução à Libras",
        icon: "🤟",
        description: "Conheça a Língua Brasileira de Sinais, sua história e importância."
    },

    {
        id: 2,
        title: "Alfabeto manual",
        icon: "🖐️",
        description: "Aprenda a representar as letras utilizando as mãos."
    },

    {
        id: 3,
        title: "Saudações em Libras",
        icon: "👋",
        description: "Aprenda sinais utilizados em cumprimentos e apresentações."
    },

    {
        id: 4,
        title: "Números e cores",
        icon: "🔢",
        description: "Conheça os sinais dos números e das cores."
    },

    {
        id: 5,
        title: "Família e cotidiano",
        icon: "👨‍👩‍👧",
        description: "Aprenda sinais relacionados à família e à rotina."
    },

    {
        id: 6,
        title: "Comunicação na escola",
        icon: "🏫",
        description: "Aprenda vocabulário para situações do ambiente escolar."
    }

];

function renderCourses() {

    const container = document.getElementById("coursesGrid");

    container.innerHTML = "";

    courseData.forEach(course => {

        const completed = student.completedLessons.includes(course.id);

        const card = document.createElement("div");

        card.className = "course-card";

        card.innerHTML = `

            <div class="course-image">
                ${course.icon}
            </div>

            <h3>${course.title}</h3>

            <p>${course.description}</p>

            <button class="primary-button"
                onclick="startCourse(${course.id})">

                ${completed ? "Revisar módulo" : "Iniciar módulo"}

            </button>

        `;

        container.appendChild(card);

    });

}

function startCourse(id) {

    const course = courseData.find(item => item.id === id);

    if (!course) return;

    if (!student.courses.includes(id)) {
        student.courses.push(id);
    }

    if (!student.completedLessons.includes(id)) {

        student.completedLessons.push(id);

        student.points += 20;

        alert(
            "Você iniciou o módulo: " + course.title +
            "\n+20 pontos pela participação!"
        );

    } else {

        alert(
            "Você está revisando o módulo: " + course.title
        );

    }

    saveStudent();

    renderCourses();

    updateDashboard();

}


// ===================================
// JOGO EDUCATIVO
// ===================================

const questions = [

    {
        sign: "👋",
        question: "Qual palavra está relacionada a este gesto?",
        answers: ["Olá", "Escola", "Família", "Água"],
        correct: "Olá"
    },

    {
        sign: "❤️",
        question: "Qual palavra representa este símbolo?",
        answers: ["Casa", "Amor", "Livro", "Amigo"],
        correct: "Amor"
    },

    {
        sign: "🏫",
        question: "Qual é o ambiente representado?",
        answers: ["Hospital", "Mercado", "Escola", "Parque"],
        correct: "Escola"
    },

    {
        sign: "👨‍👩‍👧",
        question: "Qual palavra representa este grupo?",
        answers: ["Família", "Trabalho", "Cidade", "Esporte"],
        correct: "Família"
    }

];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("gameSign").textContent =
        question.sign;

    document.getElementById("gameQuestion").textContent =
        question.question;

    document.getElementById("gameScore").textContent =
        score + " pontos";

    document.getElementById("gameFeedback").textContent = "";

    document.getElementById("gameAnswers").innerHTML = "";

    answered = false;

    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {

            if (answered) return;

            answered = true;

            if (answer === question.correct) {

                score += 10;

                student.points += 10;

                student.gameCorrect++;

                document.getElementById("gameFeedback").textContent =
                    "🎉 Muito bem! Resposta correta! +10 pontos.";

            } else {

                document.getElementById("gameFeedback").textContent =
                    "Continue tentando! A resposta correta é: " +
                    question.correct;

            }

            document.getElementById("gameScore").textContent =
                score + " pontos";

            saveStudent();

            updateDashboard();

        });

        document.getElementById("gameAnswers").appendChild(button);

    });

}

document.getElementById("nextQuestion").addEventListener("click", () => {

    if (!answered) {
        alert("Responda à pergunta antes de continuar!");
        return;
    }

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        alert(
            "Parabéns! Você terminou o jogo e conquistou " +
            score + " pontos!"
        );

        currentQuestion = 0;
        score = 0;

    }

    loadQuestion();

});


// ===================================
// ATIVIDADE EDUCATIVA
// ===================================

document.querySelectorAll(".activity-answer").forEach(button => {

    button.addEventListener("click", () => {

        const feedback = document.getElementById("activityFeedback");

        if (button.textContent.includes("língua de comunicação visual")) {

            feedback.textContent =
                "🎉 Parabéns! Você acertou!";

            feedback.style.color = "green";

            if (!button.dataset.answered) {

                student.points += 10;

                button.dataset.answered = "true";

                saveStudent();

                updateDashboard();

            }

        } else {

            feedback.textContent =
                "Não foi dessa vez! Tente novamente.";

            feedback.style.color = "red";

        }

    });

});


// ===================================
// DICIONÁRIO DE LIBRAS
// ===================================

const dictionary = [

    { word: "Olá", icon: "👋" },
    { word: "Amor", icon: "❤️" },
    { word: "Família", icon: "👨‍👩‍👧" },
    { word: "Escola", icon: "🏫" },
    { word: "Amizade", icon: "🤝" },
    { word: "Água", icon: "💧" },
    { word: "Livro", icon: "📚" },
    { word: "Obrigado", icon: "🙏" },
    { word: "Bom dia", icon: "☀️" },
    { word: "Professor", icon: "👩‍🏫" },
    { word: "Estudar", icon: "✏️" },
    { word: "Feliz", icon: "😊" }

];

function renderDictionary(search = "") {

    const container = document.getElementById("dictionaryGrid");

    container.innerHTML = "";

    const filtered = dictionary.filter(item =>
        item.word.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) {

        container.innerHTML = "<p>Nenhuma palavra encontrada.</p>";

        return;

    }

    filtered.forEach(item => {

        const card = document.createElement("div");

        card.className = "word-card";

        card.innerHTML = `

            <span>${item.icon}</span>

            <h3>${item.word}</h3>

        `;

        container.appendChild(card);

    });

}

document.getElementById("dictionarySearch").addEventListener("input", function() {

    renderDictionary(this.value);

});


// ===================================
// DESAFIOS
// ===================================

document.querySelectorAll(".complete-challenge").forEach((button, index) => {

    button.addEventListener("click", () => {

        if (student.challenges.includes(index)) {

            alert("Você já concluiu este desafio!");

            return;

        }

        student.challenges.push(index);

        student.points += 30;

        button.textContent = "Concluído ✓";

        button.disabled = true;

        button.style.background = "#d8f8e5";

        saveStudent();

        updateDashboard();

        alert("🏆 Desafio concluído! Você ganhou 30 pontos!");

    });

});


// ===================================
// CERTIFICADO
// ===================================

document.getElementById("certificateButton").addEventListener("click", () => {

    if (!student.completedLessons.includes(1)) {

        alert(
            "Para liberar o certificado, primeiro inicie o módulo de Introdução à Libras."
        );

        openSection("cursos");

        return;

    }

    document.getElementById("certificateArea").style.display = "block";

    document.getElementById("certificateDate").textContent =
        "Data: " + new Date().toLocaleDateString("pt-BR");

});


// ===================================
// INICIALIZAÇÃO
// ===================================

renderCourses();

renderDictionary();

loadQuestion();

updateDashboard();
