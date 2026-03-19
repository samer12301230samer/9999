/**
 * بوت الحظر التلقائي (bot-ban.js)
 * يقوم بمراقبة الرسائل العامة، وحظر المستخدمين الذين يستخدمون كلمات مسيئة لمدة 30 دقيقة تلقائياً.
 * يتم استثناء الأسماء المحددة من الحظر.
 * تم التعديل: لا يحظر المستخدم إذا كان محظوراً مسبقاً.
 */

(function() {
    // ==========================================
    // 1. قائمة الكلمات المسيئة (يمكنك إضافة المزيد هنا)
    // ==========================================
    const badWords = [
        "كس", "كسس", "كسوس", "زب", "زبب", "زبوب", "طيز", "نيك", "نياك", "منيوك", 
        "عاهرة", "شرموطة", "قحبة", "خنيث", "لوطي", "خول", "متناكة", "متناك", 
        "سكس", "شذوذ", "خرا", "خرى", "زبيري", "كس أمك", "كس اختك", "يلعن",
        "كسمك", "قحب", "عرص", "خصي"
    ];

    // ==========================================
    // 2. قائمة الاستثناءات (الأسماء التي لا يتم حظرها أبداً)
    // ==========================================
    const whitelist = [
        "master",
        "MASTER",
        "youcef",
        "العاصف الصحراوي"
    ];

    // ==========================================
    // 3. دالة تنفيذ الحظر التلقائي
    // ==========================================
    function autoBanUser(username, reason) {
        const banDurationMs = 30 * 60 * 1000; // 30 دقيقة
        const banExpiry = Date.now() + banDurationMs;

        const banData = {
            username: username,
            reason: reason,
            bannedBy: "Bot Auto-Ban",
            timestamp: Date.now(),
            expiry: banExpiry,
            durationText: "30 دقيقة"
        };

        // 1. إضافة الحظر في قاعدة البيانات
        database.ref('bans/' + username).set(banData).then(() => {
            
            // 2. تحديث حالة المستخدم (إجباره على الخروج)
            database.ref('users/' + username).update({
                online: false,
                lastSeen: firebase.database.ServerValue.TIMESTAMP
            });

            // 3. إرسال رسالة نظام للإعلان عن الحظر
            database.ref('messages').push({
                text: `🚫 تم حظر المستخدم ${username} تلقائياً لمدة 30 دقيقة بسبب استخدام كلمات غير لائقة.`,
                type: 'sent',
                sender: 'SYSTEM_ADMIN',
                isSystem: true,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
        });
    }

    // ==========================================
    // 4. تشغيل المراقب بعد تحميل الصفحة
    // ==========================================
    setTimeout(() => {
        if (typeof database !== 'undefined') {
            
            database.ref('messages').on('child_added', (snapshot) => {
                const msg = snapshot.val();
                
                // التحقق من أن الرسالة نصية وليست نظام
                if (msg && msg.sender && !msg.isSystem && !msg.isImage && !msg.isVoice && !msg.isFile) {
                    
                    const textContent = msg.text || "";
                    const senderName = msg.sender;

                    // التحقق من القائمة البيضاء
                    if (whitelist.includes(senderName)) {
                        return; 
                    }

                    // تحويل النص إلى أحرف صغيرة للفحص
                    const lowerText = textContent.toLowerCase();

                    // البحث عن الكلمات المسيئة
                    for (let i = 0; i < badWords.length; i++) {
                        if (lowerText.includes(badWords[i])) {
                            
                            // === [التعديل الجديد] ===
                            // قبل الحظر، نتحقق مما إذا كان المستخدم محظوراً بالفعل
                            database.ref('bans/' + senderName).once('value', (banSnapshot) => {
                                const existingBan = banSnapshot.val();
                                
                                // إذا كان هناك حظر سابق ولا يزال سارياً (لم تنتهي مدته)
                                if (existingBan && existingBan.expiry > Date.now()) {
                                    // لا نفعل شيئاً (المستخدم محظور بالفعل، لا نكرر الحظر)
                                    console.log(`User ${senderName} is already banned. Skipping.`);
                                    return;
                                }

                                // إذا لم يكن محظوراً، أو انتهى حظره، نقوم بتنفيذ الحظر الجديد
                                autoBanUser(senderName, "كلمات مسيئة: " + badWords[i]);
                            });
                            
                            break; // الخروج من حلقة الكلمات بعد العثور على تطابق
                        }
                    }
                }
            });
        }
    }, 2000);

})();