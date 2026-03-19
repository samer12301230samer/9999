/**
 * بوت تحويل روابط الصور إلى صور ظاهرة في الشات
 * يدعم: GIF, PNG, JPG, JPEG
 */

const IMAGE_BOT_NAME = "📸 بوت الصور";

// تعبير نمطي لالتقاط أي رابط ينتهي بصيغة صورة
// يدعم الروابط التي تحتوي على استعلامات (مثل روابط Giphy و Tenor)
const IMAGE_EXTENSIONS_REGEX = /(https?:\/\/[^\s]+?\.(?:gif|png|jpg|jpeg)(?:\?[^\s]*)?)/gi;

function startImageBot() {
    console.log(`${IMAGE_BOT_NAME}: جاهز للعمل`);

    // الاستماع للرسائل الجديدة
    database.ref('messages').on('child_added', (snapshot) => {
        const msg = snapshot.val();
        
        // شروط التجاهل:
        // 1. لا يوجد نص
        // 2. المرسل هو البوت نفسه (لمنع التكرار)
        if (!msg || !msg.text || msg.sender === IMAGE_BOT_NAME) return;

        // تجاهل الرسائل التي هي بالأصل صور (حتى لا يكررها البوت)
        if (msg.isImage) return;

        const text = msg.text;
        const matches = text.match(IMAGE_EXTENSIONS_REGEX);

        if (matches) {
            matches.forEach(url => {
                // تنظيف الرابط من أي علامات ترقيم عالقة في نهايته
                const cleanUrl = url.replace(/[.,;:!؟)($]$/, "");
                
                // إرسال الصورة كرسالة مستقلة
                sendBotImage(cleanUrl, msg.sender);
            });
        }
    });
}

function sendBotImage(imageUrl, originalSender) {
    // 1. بناء كائن الرسالة بنفس هيئة رسائل المستخدمين تماماً
    // لكي تظهر كصورة يجب وضع isImage: true
    const messageData = {
        text: imageUrl,
        type: "sent",
        sender: IMAGE_BOT_NAME,
        isImage: true,   // <--- هذا السطر يجعل التطبيق يعرضها كصورة
        isGif: imageUrl.includes('.gif'), 
        styles: { color: "#009688", fontWeight: "bold" }, // لون مميز للبوت
        avatarUrl: "https://cdn3.emoji.gg/emojis/9226-camera-flash.png", // صورة البروفايل للبوت
        badgeUrl: "",
        timestamp: firebase.database.ServerValue.TIMESTAMP,
        isBot: true
    };

    // 2. الإرسال المباشر لقاعدة البيانات
    database.ref('messages').push(messageData).then(() => {
        console.log(`Image Bot: تم تحويل رابط إلى صورة -> ${imageUrl}`);
    }).catch(err => {
        console.error("Image Bot Error: ", err);
    });
}

// تأخير بسيط لضمان تحميل قاعدة البيانات
setTimeout(() => {
    if (typeof database !== 'undefined') {
        startImageBot();
    }
}, 1500);