function performSearch() {
    const query = document.querySelector('nav .search-bar input').value.toLowerCase(); // النص المدخل
    const sections = document.querySelectorAll("section"); // جميع الأقسام داخل الصفحة

    let found = false; // للتحقق من إذا تم العثور على النتيجة

    sections.forEach(section => {
        if (section.textContent.toLowerCase().includes(query)) { // البحث عن النص
            section.scrollIntoView({ behavior: "smooth" }); // الانتقال إلى القسم
            found = true;
        }
    });

    if (!found) {
        alert("No results found! Try a different keyword."); // رسالة في حال لم يتم العثور على أي نتائج
    }
}
let atTop = true; // حالة الزر: هل هو في الأعلى؟

function toggleScroll() {
    if (atTop) {
        // التمرير إلى أسفل الصفحة
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
        updateButton(false); // تغيير الزر للأسفل
    } else {
        // التمرير إلى أعلى الصفحة
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        updateButton(true); // تغيير الزر للأعلى
    }
}

function updateButton(isAtTop) {
    const scrollIcon = document.getElementById('scrollIcon');
    const scrollText = document.getElementById('scrollText');
    if (isAtTop) {
        scrollIcon.innerText = '↓'; // سهم لأسفل
        scrollText.innerText = 'To Bottom';
        atTop = true;
    } else {
        scrollIcon.innerText = '↑'; // سهم لأعلى
        scrollText.innerText = 'To Top';
        atTop = false;
    }
}

// الكشف عن التمرير اليدوي من المستخدم
window.addEventListener('scroll', () => {
    if (window.scrollY === 0) {
        updateButton(true); // عند القمة
    } else if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        updateButton(false); // عند القاع
    }
});
