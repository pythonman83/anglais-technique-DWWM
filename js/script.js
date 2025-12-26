// Timer Variables
        let timerInterval;
        let timeRemaining = 30 * 60;
        let timerRunning = false;

        // Timer Functions
        function updateTimerDisplay() {
            const minutes = Math.floor(timeRemaining / 60);
            const seconds = timeRemaining % 60;
            document.getElementById('timerDisplay').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            const timerBox = document.getElementById('timerBox');
            if (timeRemaining <= 300 && timeRemaining > 60) {
                timerBox.classList.add('warning');
                timerBox.classList.remove('danger');
            } else if (timeRemaining <= 60) {
                timerBox.classList.remove('warning');
                timerBox.classList.add('danger');
            } else {
                timerBox.classList.remove('warning', 'danger');
            }
        }

        function startTimer() {
            if (!timerRunning) {
                timerRunning = true;
                document.getElementById('startBtn').style.display = 'none';
                document.getElementById('pauseBtn').style.display = 'block';
                
                timerInterval = setInterval(() => {
                    if (timeRemaining > 0) {
                        timeRemaining--;
                        updateTimerDisplay();
                    } else {
                        pauseTimer();
                        alert('⏰ Temps écoulé ! L\'épreuve est terminée.');
                    }
                }, 1000);
            }
        }

        function pauseTimer() {
            timerRunning = false;
            clearInterval(timerInterval);
            document.getElementById('startBtn').style.display = 'block';
            document.getElementById('pauseBtn').style.display = 'none';
        }

        function resetTimer() {
            pauseTimer();
            timeRemaining = 30 * 60;
            updateTimerDisplay();
            document.getElementById('timerBox').classList.remove('warning', 'danger');
        }

        // Question Functions
        function selectChoice(element) {
            const questionId = element.getAttribute('data-question');
            const questionItem = document.getElementById(questionId);
            const choices = questionItem.querySelectorAll('.choice');
            
            if (element.classList.contains('disabled')) return;
            
            choices.forEach(choice => {
                choice.classList.add('disabled');
                choice.classList.remove('selected');
                
                const isCorrect = choice.getAttribute('data-correct') === 'true';
                if (isCorrect) {
                    choice.classList.add('correct');
                }
            });
            
            const isCorrect = element.getAttribute('data-correct') === 'true';
            if (!isCorrect) {
                element.classList.add('incorrect');
            }
        }

        function checkAnswer(questionId) {
            const explanationBox = document.getElementById('exp-' + questionId);
            const closeBtn = document.getElementById('btn-close-' + questionId);
            
            explanationBox.classList.add('show');
            closeBtn.classList.add('show');
            
            explanationBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        function showExpectedAnswer(questionId) {
            const expectedAnswer = document.getElementById('exp-' + questionId);
            const closeBtn = document.getElementById('btn-close-' + questionId);
            
            expectedAnswer.classList.add('show');
            closeBtn.classList.add('show');
            
            expectedAnswer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        function closeAnswer(questionId) {
            const explanationBox = document.getElementById('exp-' + questionId);
            const closeBtn = document.getElementById('btn-close-' + questionId);
            
            explanationBox.classList.remove('show');
            closeBtn.classList.remove('show');
        }

        // Scroll Functions
        const scrollProgress = document.getElementById('scrollProgress');
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollProgress.style.width = scrolled + '%';
            
            const navbar = document.getElementById('navbar');
            if (winScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            const backToTop = document.getElementById('backToTop');
            if (winScroll > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
            
            document.querySelectorAll('.fade-in').forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 100) {
                    element.classList.add('visible');
                }
            });
        });
        
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    new bootstrap.Collapse(navbarCollapse).hide();
                }
            });
        });
        
        // Initialize
        updateTimerDisplay();
        window.dispatchEvent(new Event('scroll'));