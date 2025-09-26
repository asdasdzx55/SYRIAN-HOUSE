function sendOrder() {
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const orderDetails = document.getElementById('orderDetails').value;

    const message = `طلب جديد من المنزل السوري\n\nالاسم: ${fullName}\nالهاتف: ${phone}\nالعنوان: ${address}\n\nالطلبات:\n${orderDetails}`;

    window.open(`https://wa.me/201067168474?text=${encodeURIComponent(message)}`, '_blank');
}

function sendComplaint() {
    const name = document.getElementById('compName').value;
    const phone = document.getElementById('compPhone').value;
    const type = document.getElementById('messageType').value;
    const message = document.getElementById('compMessage').value;

    const typeText = type === 'complaint' ? 'شكوى' :
                    type === 'suggestion' ? 'اقتراح' : 'استفسار';

    const fullMessage = `رسالة ${typeText} من المنزل السوري\n\nالاسم: ${name}\nالهاتف: ${phone}\nنوع الرسالة: ${typeText}\n\nالرسالة:\n${message}`;

    window.open(`https://wa.me/201121526809?text=${encodeURIComponent(fullMessage)}`, '_blank');
}

function initAnimations() {
    const revealElements = document.querySelectorAll('p, h2');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        el.classList.add('text-reveal');
        observer.observe(el);
    });

    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        document.querySelectorAll('.section').forEach(section => {
            const speed = 0.5;
            section.style.backgroundPositionY = -(scrollPosition * speed) + 'px';
        });
    });
}

const cards=document.querySelectorAll('.product-card');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in-view')}),{threshold:.2});cards.forEach((c,i)=>{c.style.transitionDelay=(i*80)+'ms';io.observe(c);});

function onScroll(){const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;document.getElementById('progress').style.width=p+'%';document.querySelector('.header').classList.toggle('shrink',h.scrollTop>16);}

window.addEventListener('scroll',onScroll);onScroll();

window.addEventListener('load', initAnimations);

document.getElementById('openComplaints').addEventListener('click', (e) => {
    e.preventDefault();
    const sec = document.getElementById('complaints');
    sec.classList.remove('hidden');
    sec.setAttribute('aria-hidden', 'false');
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

function closeComplaints(){
    const sec = document.getElementById('complaints');
    sec.classList.add('hidden');
    sec.setAttribute('aria-hidden', 'true');
}