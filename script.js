// دالة للانتقال بين الشاشات
function goToScreen(screenNumber) {
    // إخفاء جميع الشاشات
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active-screen');
    });
    // إظهار الشاشة المطلوبة
    document.getElementById('screen' + screenNumber).classList.add('active-screen');

    // إذا كانت الشاشة الأخيرة (6)، نقوم بتفعيل حركة التناثر بعد ثانية واحدة
    if(screenNumber === 6) {
        setTimeout(() => {
            document.getElementById('finalText').classList.add('shatter');
        }, 1000);
    }
}

// دالة لجعل الأزرار تهرب (تغير مكانها)
function makeButtonsRunaway() {
    // اختيار الأزرار التي تمتلك الصنف 'runaway' فقط
    const runawayButtons = document.querySelectorAll('.runaway');

    runawayButtons.forEach(btn => {
        // تفعيل الهروب عند مرور الماوس (للكمبيوتر) أو اللمس (للهاتف)
        btn.addEventListener('mouseover', moveButton);
        btn.addEventListener('touchstart', moveButton);
    });
}

// دالة حساب المكان الجديد للزر
function moveButton(e) {
    // منع الحدث الافتراضي في الهواتف لتجنب النقر بالخطأ
    e.preventDefault(); 

    const btn = e.target;
    
    // تغيير نوع الموضع ليتمكن من الطيران في الشاشة بحرية
    btn.style.position = 'fixed';

    // حساب أقصى عرض وطول للشاشة لضمان عدم خروج الزر منها
    const maxX = window.innerWidth - btn.offsetWidth - 20; 
    const maxY = window.innerHeight - btn.offsetHeight - 20;

    // توليد إحداثيات عشوائية
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // تطبيق الإحداثيات الجديدة لتهرب من المستخدم
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// تشغيل دالة الهروب عند تحميل الصفحة
window.onload = makeButtonsRunaway;