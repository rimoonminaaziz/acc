document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            question: "أي من الغازات التالية هو المسؤول الرئيسي عن الاحتباس الحراري؟",
            options: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"],
            correct: 1,
            explanation: "ثاني أكسيد الكربون (CO₂) هو الغاز الدفيء الرئيسي الناتج عن الأنشطة البشرية مثل حرق الوقود الأحفوري."
        },
        {
            question: "ما هو المصطلح الذي يصف التحول إلى مصادر طاقة لا تنتج انبعاثات كربونية؟",
            options: ["الطاقة النووية", "الطاقة المتجددة", "الطاقة الأحفورية", "الطاقة الكهرومائية"],
            correct: 1,
            explanation: "الطاقة المتجددة (مثل الشمسية والرياح) هي الحل الرئيسي لإنتاج طاقة نظيفة دون انبعاثات."
        },
        {
            question: "ماذا تعني 'إزالة الغابات'؟",
            options: ["زراعة الأشجار", "قطع الأشجار على نطاق واسع", "ري الصحراء", "بناء السدود"],
            correct: 1,
            explanation: "إزالة الغابات تقلل من قدرة الكوكب على امتصاص CO₂ وتساهم في التغير المناخي."
        },
        {
            question: "أي من التالي يعد مثالاً على 'التكيف' مع تغير المناخ؟",
            options: ["استخدام السيارات الكهربائية", "بناء حواجز بحرية للحماية من الفيضانات", "إعادة التدوير", "إطفاء الأنوار"],
            correct: 1,
            explanation: "التكيف هو اتخاذ إجراءات للتأقلم مع آثار المناخ الحالية، مثل بناء حواجز للحماية من ارتفاع مستوى سطح البحر."
        },
        {
            question: "ما هي 'البصمة الكربونية'؟",
            options: ["نوع من الأحذية", "مقياس لكمية الكربون التي ينتجها شخص", "أثر الكربون على الورق", "ظل الأشجار"],
            correct: 1,
            explanation: "البصمة الكربونية هي مقياس لإجمالي انبعاثات غازات الدفيئة التي يسببها فرد أو منظمة."
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionTextEl = document.getElementById('question-text');
    const optionsContainerEl = document.getElementById('quiz-options-container');
    const feedbackContainerEl = document.getElementById('quiz-feedback-container');
    const nextBtn = document.getElementById('next-question-btn');
    const resultContainerEl = document.getElementById('quiz-result-container');
    const quizContainer = document.getElementById('quiz-container');
    const progressEl = document.getElementById('quiz-progress');

    function loadQuestion() {
        feedbackContainerEl.style.display = 'none';
        nextBtn.style.display = 'none';
        optionsContainerEl.innerHTML = '';

        const currentQuestion = questions[currentQuestionIndex];
        questionTextEl.textContent = currentQuestion.question;

        currentQuestion.options.forEach((option, index) => {
            const li = document.createElement('li');
            li.textContent = option;
            li.dataset.index = index;
            li.addEventListener('click', selectAnswer);
            optionsContainerEl.appendChild(li);
        });

        updateProgress();
    }

    function selectAnswer(e) {
        const selectedOption = e.target;
        const selectedIndex = parseInt(selectedOption.dataset.index);
        const correctIndex = questions[currentQuestionIndex].correct;

        Array.from(optionsContainerEl.children).forEach(child => {
            child.removeEventListener('click', selectAnswer);
            child.classList.add('disabled');
        });

        if (selectedIndex === correctIndex) {
            score++;
            selectedOption.classList.add('correct');
            feedbackContainerEl.textContent = `✔ إجابة صحيحة! ${questions[currentQuestionIndex].explanation}`;
            feedbackContainerEl.className = 'correct';
        } else {
            selectedOption.classList.add('incorrect');
            optionsContainerEl.children[correctIndex].classList.add('correct');
            feedbackContainerEl.textContent = `✘ إجابة خاطئة. ${questions[currentQuestionIndex].explanation}`;
            feedbackContainerEl.className = 'incorrect';
        }

        feedbackContainerEl.style.display = 'block';
        nextBtn.style.display = 'block';
    }

    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            fadeOutIn(loadQuestion);
        } else {
            showResults();
        }
    });

    function showResults() {
        quizContainer.innerHTML = '';
        resultContainerEl.style.display = 'block';
        resultContainerEl.innerHTML = `
            <h3>النتيجة النهائية</h3>
            <p>لقد حصلت على ${score} من ${questions.length}!</p>
            <p>${score > questions.length / 2 ? 'أداء رائع! أنت على دراية جيدة بالتغير المناخي.' : 'معلومات جيدة! استمر في التعلم.'}</p>
            <button id="restart-btn">إعادة المحاولة</button>
        `;
        quizContainer.appendChild(resultContainerEl);

        localStorage.setItem('lastScore', score);

        document.getElementById('restart-btn').addEventListener('click', restartQuiz);
    }

    function restartQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        resultContainerEl.style.display = 'none';
        fadeOutIn(loadQuestion);
    }

    function updateProgress() {
        progressEl.textContent = `السؤال ${currentQuestionIndex + 1} من ${questions.length}`;
    }

    // إضافة تأثير انتقال (fade)
    function fadeOutIn(callback) {
        quizContainer.style.opacity = 0;
        setTimeout(() => {
            callback();
            quizContainer.style.opacity = 1;
        }, 300);
    }

    // بدء الاختبار
    loadQuestion();

    // عرض آخر نتيجة محفوظة إن وجدت
    const lastScore = localStorage.getItem('lastScore');
    if (lastScore !== null) {
        console.log(`آخر نتيجة لك كانت: ${lastScore} من ${questions.length}`);
    }
});
