// emojis.js

// قائمة بروابط صور GIF المتحركة (سمايلات كلاسيكية)
const emojiList = [
    "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif", // Rolling Eyes
    "https://media.giphy.com/media/3oKIPnAiaMCws8nOsE/giphy.gif", // Laughing
    "https://media.giphy.com/media/l41lUjUgLLwWrz20w/giphy.gif", // Thumbs up old
    "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif", // Retro Smiley
    "https://media.giphy.com/media/3o7abB06u9bNzA8lu8/giphy.gif", // Cool
    "https://media.giphy.com/media/l0HlHFRbmaZtBRhXG/giphy.gif", // Clapping
    "https://media.giphy.com/media/dzaUX7CAG0Ihi/giphy.gif",     // Old School
    "https://media.giphy.com/media/3oz8xIsloV7zOmt81G/giphy.gif"  // Dance
];

// دالة لإنشاء وعرض نافذة السمايلات
function toggleEmojiPicker() {
    let picker = document.getElementById('emoji-picker');
    
    // إذا كانت النافذة موجودة مسبقاً، نقوم بإزالتها
    if (picker) {
        picker.remove();
        return;
    }

    // إنشاء حاوية السمايلات
    picker = document.createElement('div');
    picker.id = 'emoji-picker';
    picker.style.position = 'absolute';
    picker.style.bottom = '60px'; // المسافة من الأسفل
    picker.style.right = '10px';
    picker.style.width = '200px';
    picker.style.maxHeight = '200px';
    picker.style.overflowY = 'auto';
    picker.style.backgroundColor = '#fffdf0'; // لون ورقي قديم
    picker.style.border = '2px solid #5d4037';
    picker.style.borderRadius = '5px';
    picker.style.boxShadow = '2px 2px 10px rgba(0,0,0,0.3)';
    picker.style.display = 'grid';
    picker.style.gridTemplateColumns = 'repeat(3, 1fr)';
    picker.style.gap = '5px';
    picker.style.padding = '10px';
    picker.style.zIndex = '1000';

    // إضافة الصور
    emojiList.forEach(url => {
        const img = document.createElement('img');
        img.src = url;
        img.style.width = '100%';
        img.style.cursor = 'pointer';
        img.style.borderRadius = '3px';
        img.style.border = '1px solid #d7ccc8';
        img.title = "اضغط للإضافة";
        
        // عند النقر على السمايل، نضيفه لحقلة الإدخال
        img.onclick = () => {
            const input = document.getElementById('msgInput');
            // هنا نضيف الوسم الخاص بالصورة ليتم إرسالها كصورة
            // أو يمكنك إضافة الرابط فقط إذا كان الدعم مخصصاً
            input.value += ` [smile]`; 
            // لجعلها تظهر كصورة في الشات مباشرة سنعدل دالة الإرسال في HTML
            // الخيار الأسهل: نضع الـ URL جاهزاً للإرسال
            input.value = url; 
            
            // إغلاق النافذة
            picker.remove();
        };
        picker.appendChild(img);
    });

    // إضافة النافذة لمنطقة الإدخال
    document.querySelector('.input-area').appendChild(picker);
}