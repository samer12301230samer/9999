
let botSamInterval; // متغير عام في ملف البوت

// تعديل دالة التشغيل لتخزين الـ ID
function startBotSam() {
    // ... كود التشغيل ...
    botSamInterval = setInterval(() => { ... }, 1000); 
}

// إضافة دالة الإيقاف
function stopBotSam() {
    if (botSamInterval) clearInterval(botSamInterval);
}
/* === ملف bot-sam.js === */
const BOT_SAM_CONFIG = {
    name: "ADMIN.SAM",
    avatar: "https://media.giphy.com/avatars/Schuetzengasse/d0O3Z3haXXpV.gif", // ضع رابط صورة البوت هنا
    messages: [
        { text: "نحن هنا من أجل ان لا نفرد انفسنا على بعض .الاحترام حق ومن لم يجد الحقيقة يذهب لأي مكان", delay: 200000000000000000000000000 }, // 20 ثانية
        { text: "لا يهمني الامر ولكن يهمني أن ارى تفاعل باحترام وبثقة عمياء", delay: 15000000000000000000000000000 }, // 15 ثانية
        { text: "الموقع غير متعدد الغرف لمنع المشاكل او الكثرة تُسبب مشاكل نحن بأبعد بعد عن أن نراها بأم أعيننا", delay: 20000000000000000000 }, // 200 ثانية ونصف
        { text: "لشراء ميزة النيتروا من داخل المتجر يوجد نيتروا لمدة 1 ساعة ونيتروا لمدة 10 ايام ونيتروا لمدة 15 يوم بأسعار منخفضة حتا اسعار خيالية ميزة النيتروا تسمح لك بأن تخصص لون لمعة اسمك", delay: 3000000000000000000000000000000000 }, // 300 ثانية
        { text: "يرجى الالتزام بالآداب العامة واحترام الجميع ❤️", delay: 12000000000000000000000000000000000000 }, // دقيقتين
        { text: "هل تحتاجون مساعدة؟ أنا هنا للخدمة 🛠️", delay: 15000000000000000000 }, // 5 دقائق
        { text: "صل على النبي اللهم صل وسلم وبارك على سيدنا محمد", delay: 300000000000000000000000 }, // 5 دقائق
        { text: "لا تنسوا الاستمتاع بالأغاني في الراديو 📻", delay: 6000000000000000000000 }, // 10 دقائق
        { text: "جلسة ممتعة للجميع، نتمنى لكم وقتاً سعيداً ✨", delay: 18000000000000000000000000 } // نصف ساعة
    ]
};

// دالة لتشغيل البوت
function startBotSam() {
    if (!BOT_SAM_CONFIG.messages) return;

    BOT_SAM_CONFIG.messages.forEach(msg => {
        setTimeout(() => {
            // التحقق من وجود المستخدم قبل الإرسال
            if (currentUser) {
                sendBotSamMessage(msg.text);
            }
        }, msg.delay);
    });
}

// دالة إرسال رسالة البوت إلى القاعدة
function sendBotSamMessage(text) {
    database.ref("messages").push({
        text: text,
        type: "sent",
        sender: BOT_SAM_CONFIG.name,
        isBot: true, // تعليمها كرسالة بوت
        botName: "SAM", // نوع البوت للتمييز
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });
}