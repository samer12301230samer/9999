/* ==========================================
   بوت KILLER - النسخة "الغبية" (مطابقة طبق الأصل)
   ========================================== */

// 1. إعدادات البوت
const KILLER_CONFIG = {
    name: "KILLER",
    avatar: "https://media.baamboozle.com/uploads/images/130955/1613620974_65650_gif-url.gif"
};

// 2. جدول الردود
const botReplies = [
    // --- قسم الجمل الطويلة (يبحث عنها كجزء من النص) ---
    {
        keywords: ["killer انت اهبل", "يا اهبل", "انت غبي"],
        reply: "ول ليش يعني انت مش اهبل مني {user}؟ 😏",
        type: "sentence"
    },
    {
        keywords: ["ما هي عاصمة مصر", "عاصمة مصر"],
        reply: "عاصمة مصر هي القاهرة يا {user} 🕌.",
        type: "sentence"
    },
    
    // --- قسم الكلمات المفردة (غبي جداً: يجب أن تكون الرسالة مطابقة 100% للكلمة) ---
    // لو كتبت "مرحبا كيفكم" سيتجاهلها لأنها لا تساوي "مرحبا"
    {
        keywords: ["مرحبا", "هاي", "هلا"],
        reply: "مراحب يا هلا 🤙 نورت الشات يا {user}.",
        type: "word"
    },
    {
        keywords: ["شلونكم", "كيفكم", "شو اخباركم"],
        reply: "الحمد لله بخير 🌹، وانت كيف حالك يا غالي {user}؟",
        type: "word"
    },
    {
        keywords: ["فلسطين"],
        reply: "فلسطين هي اعظم وافخم الدول العالمية ويجب ان لا نقول الا الحقيقة أين انتم عن هذا يجب ان لا تجيبوا الا بالحق حتا نكون معكم صريحين لدرجة أنكم سوف تخجلون من انفسكم من شدة حقائقنا الحقيقية {user}",
        type: "word"
    },
    {
        keywords: ["فلسطين العشق"],
        reply: "فلسطين فخر كل شيء 🌹 يا {user}",
        type: "word"
    },
    {
        keywords: ["مساء الخير", "صباح الخير"],
        reply: "مساء النور والورود 🌹 يا {user}",
        type: "word"
    },
    {
        keywords: ["الوداع", "الوداع يا زمن"],
        reply: "الوداع شيء جميل بحال كان صادق  🌹 يا {user}",
        type: "word"
    },
    
    // --- قسم الاستدعاء (الذكاء الوحيد: يكفي وجود الكلمة) ---
    {
        keywords: ["killer"], 
        reply: "تفضل يا غالي بشو بقدر اساعدك {user}؟ 👊",
        type: "trigger"
    }
];

// 3. مخزن الرسائل المعالجة
const processedMessages = {};

// 4. دالة الإرسال
function sendKillerMessage(text) {
    database.ref("messages").push({
        text: text,
        sender: KILLER_CONFIG.name,
        avatarUrl: KILLER_CONFIG.avatar,
        isBot: true,
        styles: { 
            color: "#00E5FF",
            fontWeight: "bold",
            fontSize: "30px"
        },
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });
}

// 5. المنطق الجامد (غبي تماماً في نوع word)
database.ref("messages").on("child_added", (snapshot) => {
    const msg = snapshot.val();
    
    if (!msg || msg.sender === KILLER_CONFIG.name) return;

    const msgKey = snapshot.key;
    if (processedMessages[msgKey]) return;

    const text = msg.text.toLowerCase().trim();
    
    foundMatch:
    for (const item of botReplies) {
        
        for (const keyword of item.keywords) {
            const keywordLower = keyword.toLowerCase();
            let isMatch = false;

            // --- تطبيق المنطق الجامد ---
            
            if (item.type === "word") {
                // منطق غبي: هل النص المدخل يساوي الكلمة بالضبط؟
                // لا يهم ماذا يقول المستخدم، لا يوجد بحث، فقط مقارنة نصية
                if (text === keywordLower) {
                    isMatch = true;
                }
            } 
            else if (item.type === "trigger") {
                // منطق الاستدعاء: يكفي وجود الكلمة (للـ killer فقط)
                if (text.includes(keywordLower)) {
                    isMatch = true;
                }
            } 
            else {
                // منطق الجمل: بحث جزئي (للجمل الطويلة فقط)
                if (text.includes(keywordLower)) {
                    isMatch = true;
                }
            }

            // إذا تحقق التطابق
            if (isMatch) {
                processedMessages[msgKey] = true;
                let replyText = item.reply.replace("{user}", msg.sender);
                
                setTimeout(() => sendKillerMessage(replyText), 1200);
                
                break foundMatch;
            }
        }
    }
});

// 6. التنسيق
if (!document.getElementById('killer-style')) {
    document.head.insertAdjacentHTML('beforeend', `
        <style id="killer-style">
            .killer-blue-shimmer {
                background: linear-gradient(90deg, #006064, #00bcd4, #fff, #00bcd4);
                background-size: 200% auto;
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                animation: shine-blue 2s linear infinite;
                font-weight: bold;
            }
            @keyframes shine-blue { to { background-position: 200% center; } }
        </style>
    `);
}