/**
 * ==============================
 * بوت تشغيل يوتيوب التلقائي (YouTube Bot) - النسخة النهائية
 * ==============================
 */

(function() {
    'use strict';

    const BOT_NAME = "YouTube Bot 🎬";

    /**
     * دالة محسنة لاستخراج معرف الفيديو من الروابط المعقدة
     */
    function extractVideoID(url) {
        if (!url) return null;
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname.includes("youtu.be")) {
                return urlObj.pathname.slice(1);
            } else if (urlObj.hostname.includes("youtube.com")) {
                if (urlObj.pathname === "/watch") {
                    return urlObj.searchParams.get("v");
                }
                if (urlObj.pathname.startsWith("/embed/") || urlObj.pathname.startsWith("/v/")) {
                    return urlObj.pathname.split("/")[2];
                }
            }
        } catch (e) {
            // تجاهل الأخطاء واستخدم Regex
        }
        const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
        const match = url.match(regex);
        return match ? match[1] : null;
    }

    /**
     * إرسال رسالة البوت
     * الهدف: إرسال الرابط فقط ليقوم كود العرض (renderMessage) بتحويله لفيديو
     */
    function sendYouTubeBotMessage(videoID, originalSender) {
        if (!window.database) {
            console.error("Database not initialized for YouTube Bot");
            return;
        }

        // نقوم بإرسال الرابط كنص للرسالة
        const videoUrl = `https://www.youtube.com/watch?v=${videoID}`;
        
        const messageData = {
            text: videoUrl, // <--- هنا نرسل الرابط، وسيتم تحويله لفيديو تلقائياً في renderMessage
            type: "sent",
            sender: BOT_NAME,
            isBot: true, 
            timestamp: firebase.database.ServerValue.TIMESTAMP
        };

        database.ref("messages").push(messageData);
    }

    /**
     * ميزة جديدة: إيقاف تشغيل الفيديو الحالي
     * تقوم بالبحث عن آخر رسالة للبوت وتغيير محتواها لإيقاف التشغيل
     */
    function stopCurrentVideo() {
        if (!window.database) return;

        const messagesRef = database.ref("messages");
        
        // جلب آخر 20 رسالة للبحث عن آخر فيديو قام البوت بتشغيله
        messagesRef.orderByChild("timestamp").limitToLast(20).once("value", (snapshot) => {
            let lastBotVideoKey = null;
            
            snapshot.forEach((childSnapshot) => {
                const msg = childSnapshot.val();
                // البحث عن رسالة بوت تحتوي على رابط يوتيوب
                if (msg.sender === BOT_NAME && msg.isBot && msg.text && extractVideoID(msg.text)) {
                    lastBotVideoKey = childSnapshot.key;
                }
            });

            // إذا تم العثور على فيديو، نقوم بتحديث الرسالة
            if (lastBotVideoKey) {
                messagesRef.child(lastBotVideoKey).update({
                    text: "⏹️ تم إيقاف التشغيل بواسطة المستخدم.",
                    // إزالة أي خصائص قد تسبب إعادة التشغيل (اختياري حسب كود العرض لديك)
                }).then(() => {
                    console.log("YouTube Bot: Video stopped successfully.");
                }).catch((error) => {
                    console.error("Error stopping video:", error);
                });
            }
        });
    }

    /**
     * معالجة الرسائل الجديدة
     */
    function processMessage(snapshot) {
        const msgData = snapshot.val();
        
        // شروط التنفيذ:
        // 1. ليست رسالة نظام
        // 2. ليست رسالة بوت (لمنع الدورات اللانهائية)
        // 3. تحتوي على نص
        if (msgData && !msgData.isSystem && !msgData.isBot && msgData.text && msgData.sender !== BOT_NAME) {
            
            const textContent = msgData.text.trim();

            // --- تحقق من أمر الإيقاف ---
            if (textContent === "/STOP" || textContent === "/stop") {
                console.log("YouTube Bot: Stop command detected.");
                stopCurrentVideo();
                return; // الخروج من الدالة بعد تنفيذ الأمر
            }

            // --- البحث عن روابط يوتيوب ---
            const urlRegex = /(https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+))/g;
            const matches = textContent.match(urlRegex);

            if (matches) {
                matches.forEach(url => {
                    const videoID = extractVideoID(url);
                    if (videoID) {
                        console.log("YouTube Bot: Detected Video ID:", videoID);
                        sendYouTubeBotMessage(videoID, msgData.sender);
                    }
                });
            }
        }
    }

    /**
     * تشغيل البوت
     */
    function startYouTubeBot() {
        if (typeof firebase === 'undefined' || !firebase.database) {
            setTimeout(startYouTubeBot, 1000);
            return;
        }
        
        console.log("YouTube Bot: Active and Monitoring...");
        database.ref("messages").on("child_added", processMessage);
    }

    if (document.readyState === 'complete') {
        startYouTubeBot();
    } else {
        window.addEventListener('load', startYouTubeBot);
    }

})();