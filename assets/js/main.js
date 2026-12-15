// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('加速器官网已加载');
    initializeAd();
    initializeScrollEffects();
    initializeNavigation();
});

// 初始化广告关闭功能
function initializeAd() {
    const closeBtn = document.querySelector('.popup-close');
    const adSection = document.querySelector('.ad-section');

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (adSection) {
                adSection.style.display = 'none';
                localStorage.setItem('ad-closed', 'true');
            }
        });
    }

    if (localStorage.getItem('ad-closed') === 'true') {
        if (adSection) {
            adSection.style.display = 'none';
        }
    }
}

// 初始化滚动效果
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.article-card, .feature-card, .news-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 初始化导航
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// CTA按钮点击事件
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        const articlesSection = document.querySelector('#articles');
        if (articlesSection) {
            articlesSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// 阅读全文链接
const readMoreLinks = document.querySelectorAll('.read-more');
readMoreLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        window.location.href = href;
    });
});

// 页面性能监测
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('页面加载时间: ' + pageLoadTime + 'ms');
        }, 0);
    });
}

// 返回顶部功能
const scrollTopButton = document.createElement('button');
scrollTopButton.id = 'scroll-to-top';
scrollTopButton.setAttribute('aria-label', '返回顶部');
scrollTopButton.innerHTML = '↑';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #FF6B6B;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 24px;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollTopButton.style.display = 'block';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

scrollTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

console.log('加速器官网JavaScript已初始化完成');
