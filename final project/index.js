// ── Loader ──
window.addEventListener('load', function() {
    var loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(function() {
            loader.style.display = 'none';
        }, 500);
    }
});

// ── Mobile Menu ──
var menuBtn = document.getElementById('menuBtn');
var mobileMenu = document.getElementById('mobileMenu');
var menuOverlay = document.getElementById('menuOverlay');
var menuClose = document.getElementById('menuClose');
var menuIcon = document.getElementById('menuIcon');
var mobileLinks = document.querySelectorAll('.mobile-links a');

function openMenu() {
    mobileMenu.classList.add('open');
    menuOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    menuIcon.setAttribute('data-icon', 'mdi:close');
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('show');
    document.body.style.overflow = '';
    menuIcon.setAttribute('data-icon', 'mdi:menu');
}

menuBtn.addEventListener('click', function () {
    if (mobileMenu.classList.contains('open')) {
        closeMenu();
    } else {
        openMenu();
    }
});

menuClose.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

// ── Navbar scroll effect ──
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// ── Intersection Observer for scroll animations ──
var observedElements = document.querySelectorAll('.obs');

var observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('v');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observedElements.forEach(function (el) {
    observer.observe(el);
});

// ── Smooth scroll for any remaining anchor links (e.g. #home) ──
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;

        var target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            var offset = 80;
            var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    });
});

// ── Quiz Functionality ──
(function() {
    var quizContainer = document.getElementById('quizQuestions');
    if (!quizContainer) return;

    var questions = quizContainer.querySelectorAll('.quiz-question');
    var progressFill = document.getElementById('progressFill');
    var progressText = document.getElementById('progressText');
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    var quizActions = document.querySelector('.quiz-actions');
    var quizResult = document.getElementById('quizResult');
    var retryBtn = document.getElementById('retryBtn');

    var quizData = {
        currentQuestion: 0,
        totalQuestions: 10,
        score: 0,
        answers: []
    };

    function updateProgress() {
        var progress = (quizData.currentQuestion / quizData.totalQuestions) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = (quizData.currentQuestion + 1) + '/' + quizData.totalQuestions;
    }

    function showQuestion(index) {
        questions.forEach(function(q, i) {
            q.classList.toggle('active', i === index);
        });

        prevBtn.disabled = index === 0;

        if (index === quizData.totalQuestions - 1) {
            nextBtn.innerHTML = 'See Results <span class="iconify" data-icon="mdi:check"></span>';
        } else {
            nextBtn.innerHTML = 'Next <span class="iconify" data-icon="mdi:arrow-right"></span>';
        }

        updateProgress();
    }

    function selectOption(optionEl, questionEl) {
        var options = questionEl.querySelectorAll('.option');
        options.forEach(function(opt) {
            opt.classList.remove('selected', 'correct', 'incorrect');
        });

        optionEl.classList.add('selected');

        var isCorrect = optionEl.dataset.value === 'correct';
        quizData.answers[quizData.currentQuestion] = isCorrect;

        nextBtn.disabled = false;
    }

    function showResults() {
        quizData.score = quizData.answers.filter(function(a) { return a; }).length;

        questions.forEach(function(q) { q.classList.remove('active'); });
        quizActions.style.display = 'none';
        document.querySelector('.quiz-progress').style.display = 'none';

        document.getElementById('scoreNumber').textContent = quizData.score + '/' + quizData.totalQuestions;

        var title = '';
        var message = '';
        var icon = '';

        if (quizData.score >= 8) {
            title = 'Outstanding! 🏆';
            message = 'You have excellent knowledge of Ghanaian culture! Your understanding of our traditions, heritage, and values is remarkable. This knowledge is the foundation of true patriotism.';
            icon = '🏆';
        } else if (quizData.score >= 5) {
            title = 'Well Done! 🌟';
            message = 'You have good knowledge of Ghanaian culture. Keep learning and exploring more about our rich heritage.';
            icon = '🌟';
        } else {
            title = 'Keep Learning! 📚';
            message = "There's always more to discover about Ghanaian culture. Explore the pages of this website to learn more.";
            icon = '📚';
        }

        document.getElementById('resultTitle').innerHTML = title;
        document.getElementById('resultMessage').textContent = message;
        document.querySelector('.result-icon').textContent = icon;

        quizResult.classList.add('active');
    }

    function resetQuiz() {
        quizData.currentQuestion = 0;
        quizData.score = 0;
        quizData.answers = [];

        questions.forEach(function(q) {
            q.querySelectorAll('.option').forEach(function(opt) {
                opt.classList.remove('selected', 'correct', 'incorrect');
            });
        });

        quizResult.classList.remove('active');
        quizActions.style.display = 'flex';
        document.querySelector('.quiz-progress').style.display = 'flex';

        showQuestion(0);
    }

    questions.forEach(function(questionEl) {
        questionEl.querySelectorAll('.option').forEach(function(optionEl) {
            optionEl.addEventListener('click', function() {
                if (!optionEl.classList.contains('selected')) {
                    selectOption(optionEl, questionEl);
                }
            });
        });
    });

    prevBtn.addEventListener('click', function() {
        if (quizData.currentQuestion > 0) {
            quizData.currentQuestion--;
            showQuestion(quizData.currentQuestion);
        }
    });

    nextBtn.addEventListener('click', function() {
        if (quizData.currentQuestion < quizData.totalQuestions - 1) {
            quizData.currentQuestion++;
            showQuestion(quizData.currentQuestion);
        } else {
            showResults();
        }
    });

    if (retryBtn) {
        retryBtn.addEventListener('click', resetQuiz);
    }

    showQuestion(0);
})();

// ── Gallery Functionality ──
(function() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length === 0 || galleryItems.length === 0) return;

    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            var filter = btn.dataset.filter;

            galleryItems.forEach(function(item) {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    setTimeout(function() { item.style.opacity = '1'; }, 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(function() { item.style.display = 'none'; }, 300);
                }
            });
        });
    });
})();

// ── Gallery Fade-in Animation ──
(function() {
    var fadeElements = document.querySelectorAll('.fade-up');
    if (fadeElements.length === 0) return;

    var fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(function(el) {
        fadeObserver.observe(el);
    });
})();

// ── Contact Form Handler with Formspree ──
var contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        var submitBtn = contactForm.querySelector('.submit-btn');
        var originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span><span class="iconify" data-icon="mdi:loading"></span>';
        submitBtn.disabled = true;
        
        try {
            var formData = new FormData(contactForm);
            var response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            } else {
                alert('There was a problem sending your message. Please try again.');
            }
        } catch (error) {
            alert('There was a problem sending your message. Please try again.');
        }
        
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    });
}

// ── Mission & Goals Panel Functionality ──
(function() {
    var readMoreBtns = document.querySelectorAll('.read-more-btn');
    
    if (readMoreBtns.length === 0) return;
    
    var panels = document.querySelectorAll('.mission-panels');
    
    readMoreBtns.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            var panelId = btn.dataset.panel;
            
            panels.forEach(function(panel) {
                var panelItems = panel.querySelectorAll('.panel-item');
                var panelOverlay = panel.querySelector('.panel-overlay');
                var panelClose = panel.querySelector('.panel-close');
                
                panelItems.forEach(function(item) {
                    item.classList.remove('active');
                });
                
                var targetPanel = panel.querySelector('#' + panelId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                    panel.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    panelClose.addEventListener('click', function() {
                        panel.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                    
                    panelOverlay.addEventListener('click', function() {
                        panel.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                }
            });
        });
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            panels.forEach(function(panel) {
                if (panel.classList.contains('active')) {
                    panel.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });
})();

// ── Gallery Lightbox ──
(function() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    var galleryItems = document.querySelectorAll('.gallery-item');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxTitle = document.getElementById('lightbox-title');
    var lightboxDesc = document.getElementById('lightbox-desc');
    var lightboxDetails = document.getElementById('lightbox-details');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    
    var currentIndex = 0;
    var images = [];
    
    galleryItems.forEach(function(item, index) {
        var img = item.querySelector('img');
        var title = item.querySelector('h4').textContent;
        var desc = item.querySelector('p').textContent;
        var details = item.dataset.details || '';
        
        images.push({
            src: img.src,
            title: title,
            desc: desc,
            details: details
        });
        
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            currentIndex = index;
            showImage(currentIndex);
        });
    });
    
    function showImage(index) {
        var imgData = images[index];
        lightboxImg.src = imgData.src;
        lightboxTitle.textContent = imgData.title;
        lightboxDesc.textContent = imgData.desc;
        lightboxDetails.innerHTML = imgData.details ? '<p>' + imgData.details + '</p>' : '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }
    
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPrev();
        } else if (e.key === 'ArrowRight') {
            showNext();
        }
    });
})();

// ── Gallery Slideshow with Audio ──
(function() {
    var startSlideshowBtn = document.getElementById('startSlideshow');
    if (!startSlideshowBtn) return;
    
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxTitle = document.getElementById('lightbox-title');
    var lightboxDesc = document.getElementById('lightbox-desc');
    var lightboxDetails = document.getElementById('lightbox-details');
    
    var galleryItems = document.querySelectorAll('.gallery-item');
    var images = [];
    
    galleryItems.forEach(function(item) {
        var img = item.querySelector('img');
        var title = item.querySelector('h4').textContent;
        var desc = item.querySelector('p').textContent;
        var details = item.dataset.details || '';
        
        images.push({
            src: img.src,
            title: title,
            desc: desc,
            details: details
        });
    });
    
    var currentIndex = 0;
    var slideshowInterval = null;
    var isPlaying = false;
    var slideshowAudio = null;
    var audioMuted = false;
    var galleryAudioElement = document.getElementById('galleryAudio');
    var toggleAudioBtn = document.getElementById('toggleAudio');
    
    var audioSrc = 'images/gallery-music.mpeg';
    
    function createAudio() {
        if (!slideshowAudio) {
            slideshowAudio = galleryAudioElement || new Audio(audioSrc);
            slideshowAudio.loop = true;
            slideshowAudio.volume = 0.5;
        }
        return slideshowAudio;
    }
    
    function updateAudioButton() {
        if (!toggleAudioBtn) return;
        if (audioMuted) {
            toggleAudioBtn.innerHTML = '<span class="iconify" data-icon="mdi:volume-off"></span><span>Sound Off</span>';
        } else {
            toggleAudioBtn.innerHTML = '<span class="iconify" data-icon="mdi:volume-high"></span><span>Sound On</span>';
        }
        toggleAudioBtn.disabled = !isPlaying;
    }
    
    function setAudioMuted(value) {
        audioMuted = value;
        if (slideshowAudio) {
            slideshowAudio.muted = value;
            if (value) {
                slideshowAudio.pause();
            } else if (isPlaying) {
                slideshowAudio.play().catch(function() {
                    console.log('Audio playback requires user interaction.');
                });
            }
        }
        updateAudioButton();
    }
    
    function showSlide(index) {
        var imgData = images[index];
        lightboxImg.src = imgData.src;
        lightboxTitle.textContent = imgData.title;
        lightboxDesc.textContent = imgData.desc;
        lightboxDetails.innerHTML = imgData.details ? '<p>' + imgData.details + '</p>' : '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % images.length;
        showSlide(currentIndex);
    }
    
    function startSlideshow() {
        if (isPlaying) return;
        
        currentIndex = 0;
        showSlide(currentIndex);
        
        var audio = createAudio();
        audio.play().catch(function(e) {
            console.log('Audio playback requires user interaction first. Click the slideshow button to start with music.');
        });
        
        isPlaying = true;
        startSlideshowBtn.innerHTML = '<span class="iconify" data-icon="mdi:pause-circle"></span> Pause Slideshow';
        
        var toggleBtn = document.getElementById('toggleSlideshow');
        if (toggleBtn) {
            toggleBtn.innerHTML = '<span class="iconify" data-icon="mdi:pause-circle"></span><span>Pause</span>';
        }
        
        slideshowInterval = setInterval(nextSlide, 3000);
        updateAudioButton();
    }
    
    function stopSlideshow() {
        if (slideshowInterval) {
            clearInterval(slideshowInterval);
            slideshowInterval = null;
        }
        
        if (slideshowAudio) {
            slideshowAudio.pause();
            slideshowAudio.currentTime = 0;
        }
        
        isPlaying = false;
        startSlideshowBtn.innerHTML = '<span class="iconify" data-icon="mdi:play-circle"></span> Start Slideshow';
        
        var toggleBtn = document.getElementById('toggleSlideshow');
        if (toggleBtn) {
            toggleBtn.innerHTML = '<span class="iconify" data-icon="mdi:play-circle"></span><span>Slideshow</span>';
        }
        
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        updateAudioButton();
    }
    
    function toggleSlideshow() {
        if (isPlaying) {
            stopSlideshow();
        } else {
            startSlideshow();
        }
    }
    
    startSlideshowBtn.addEventListener('click', toggleSlideshow);
    
    if (toggleAudioBtn) {
        toggleAudioBtn.addEventListener('click', function() {
            setAudioMuted(!audioMuted);
        });
    }
    
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    
    closeBtn.addEventListener('click', function() {
        if (isPlaying) {
            stopSlideshow();
        }
    });
    
    prevBtn.addEventListener('click', function() {
        if (isPlaying) {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showSlide(currentIndex);
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (isPlaying) {
            nextSlide();
        }
    });
    
    var toggleSlideshowBtn = document.getElementById('toggleSlideshow');
    if (toggleSlideshowBtn) {
        toggleSlideshowBtn.addEventListener('click', toggleSlideshow);
    }
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox && isPlaying) {
            stopSlideshow();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape' && isPlaying) {
            stopSlideshow();
        } else if (e.key === 'ArrowLeft' && isPlaying) {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showSlide(currentIndex);
        } else if (e.key === 'ArrowRight' && isPlaying) {
            nextSlide();
        }
    });
})();