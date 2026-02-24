document.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const hiddenSection = this.previousElementSibling;
            
            if (hiddenSection.style.display === 'none' || hiddenSection.style.display === '') {
                hiddenSection.style.display = 'block';
                this.innerHTML = '&gt;&gt;とじる';
            } else {
                hiddenSection.style.display = 'none';
                this.innerHTML = '&gt;&gt;もっとみる';
            }
        });
    });

    const hamburger = document.getElementById('hamburger');
    const globalNav = document.getElementById('global-nav');

    if (hamburger && globalNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            globalNav.classList.toggle('active');
        });

        const navLinks = globalNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                globalNav.classList.remove('active');
            });
        });
    }

    const form = document.querySelector('.application-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('説明会の予約を受け付けました！\n（※本番環境ではサーバーへ送信されます）');
            form.reset();
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
