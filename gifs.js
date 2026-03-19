// gifs.js - ملف الصور المتحركة
// يمكنك إضافة روابط صور GIF من أي موقع (Giphy, Imgur, أو روابط مباشرة)

const gifCategories = [
    {
        name: "ترحيب",
        icon: "👋",
        gifs: [
            "https://cdn3.emoji.gg/emojis/937928-alien-yap.gif",
            "https://cdn3.emoji.gg/emojis/588885-67.gif",
            "https://cdn3.emoji.gg/emojis/411728-evilcat.gif",
            "https://cdn3.emoji.gg/emojis/481506-gear5luffyrun.gif",
            "https://cdn3.emoji.gg/emojis/204026-respectfulblink.gif",
            "https://cdn3.emoji.gg/emojis/878417-redchristmasgloves.gif",
            "https://cdn3.emoji.gg/emojis/986146-fireheart.gif",
            "https://cdn3.emoji.gg/emojis/411728-evilcat.gif",
            "https://cdn3.emoji.gg/emojis/273219-mochi.gif",
            "https://sahr0.com/sico/1753950154502.gif",
            "https://cdn3.emoji.gg/emojis/592070-howling-castle-goomy.gif",
            "https://cdn3.emoji.gg/emojis/905900-wagurihappy.gif",
            "https://sahr0.com/sico/1747700046863.gif",
            "https://cdn3.emoji.gg/emojis/705133-megumi-pat2.gif",
            "https://sahr0.com/sico/1748787462425.gif",
            "https://cdn3.emoji.gg/emojis/395663-boogie.gif",
            "https://cdn3.emoji.gg/emojis/4972-reze.gif"
        ]
    },
    {
        name: "حب",
        icon: "❤️",
        gifs: [
            "https://emoji.discadia.com/emojis/887af30e-c326-4f7c-805e-9bedb5e287db.GIF",
            "https://emoji.discadia.com/emojis/8a817df7-7d38-4651-8f30-565deba8139a.png",
            "https://cdn3.emoji.gg/emojis/53603-mwuaa.gif",
            "https://emoji.discadia.com/emojis/bcf3041e-7bdf-4827-a125-d3afc7591791.gif",
            "https://emoji.discadia.com/emojis/5c14f8d6-ce0d-4001-8946-1463ffe2a3fb.png",
            "https://emoji.discadia.com/emojis/5229ff18-7fe2-4f72-b81b-c68734b406d8.GIF"
        ]
    },
    {
        name: "بنشرت",
        icon: "😂",
        gifs: [
            "https://emoji.discadia.com/emojis/f6d0cd83-eca2-4de5-9e9b-1ebaabfbfe5d.gif",
            "https://emoji.discadia.com/emojis/d173e3af-73ea-4f7a-8556-0b1dfedf682b.GIF",
            "https://emoji.discadia.com/emojis/00c8fe9b-b7d2-43fc-8d22-aad2db7ca052.gif",
            "https://emoji.discadia.com/emojis/d3b076ac-494d-4e8e-8bf8-4473f18113d2.GIF",
            "https://emoji.discadia.com/emojis/b6180c59-69e4-4b8e-8305-99429229fd8a.gif",
            "https://emoji.discadia.com/emojis/b8875424-07b2-4a71-b71b-fd66c8347155.GIF"
        ]
    },
    {
        name: "ضحك",
        icon: "😂",
        gifs: [
            "https://sahr0.com/emo/1735542605714.gif",
            "https://emoji.discadia.com/emojis/1098e3c2-08ad-425e-806c-416c8c784dc8.gif",
            "https://emoji.discadia.com/emojis/cd0b4f00-8f91-4032-9259-b2437813f212.gif",
            "https://emoji.discadia.com/emojis/4cfbd197-370c-46eb-89f0-21bbf4d4dbae.gif",
            "https://emoji.discadia.com/emojis/01897730-a806-4240-9c8d-06aa168a6aed.gif",
            "https://emoji.discadia.com/emojis/04da0171-8d40-4a5d-bd32-8efd5e6ca58e.gif"
        ]
    },
    {
        name: "رواق",
        icon: "🙏",
        gifs: [
            "https://i.pinimg.com/originals/ea/bc/80/eabc803b990d179c072ec4113d212f24.gif",
            "https://media0.giphy.com/media/v1.Y2lkPTZjMDliOTUyd2Y0ZmxlYXMwZHNtbnk4bnc1cHZ0MGF5MjUxZjRzcnhnZnN2aWxiMSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/0wVP8M9rEwxPxNC0Xc/200.gif",
            "https://media.tenor.com/M0pNcUIseIQAAAAM/neon-sign-neon.gif",
            "https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUybHJmeXFweGpnZnhodWU2ZjEydG52dnBpNzR2enhpNXIyNzl5a3pubSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LklCtMxfQfj51MU1C9/giphy.gif",
            "https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyZjk2ZnE2M3JpaWt2Mmw5MzRodHppMzc5ZzM4Mm9mMGVkZzkwaXl6byZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Zev1Fph1K7CJW/200.gif",
            "https://media0.giphy.com/media/v1.Y2lkPTZjMDliOTUyYzh2ZmdnenlodXdjNzUzYnhtdW9jMHlmNWIwMHN3NHBqN29kN2htdiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/RLhy4iGDeN9PBaNiAp/200w.gif"
        ]
    },
    {
        name: "وداع",
        icon: "👋",
        gifs: [
            "https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyY3lvYzRpdmpiZ3U1cng2czJsdHhvYmVpamVwbm1xb3Jpc3o1ZTBweCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/J26htwWk6cxjUMtsLK/source.gif",
            "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/a7e7ee89-6921-4dab-914e-66b8575f5374/d4kwkr4-46c9d47e-8808-4b9c-a4ce-71724139516a.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9hN2U3ZWU4OS02OTIxLTRkYWItOTE0ZS02NmI4NTc1ZjUzNzQvZDRrd2tyNC00NmM5ZDQ3ZS04ODA4LTRiOWMtYTRjZS03MTcyNDEzOTUxNmEuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.U1GnAaiBSLxyDmHYanaA5EJEZtwXsC9vM-ogxIHCIco",
            "https://img1.picmix.com/output/stamp/normal/7/6/6/0/2640667_a423b.gif",
            "https://img.wattpad.com/af6cdb40a568b6b31ce4a861ab4a1a83188a97c8/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f6f664e4455354f695561447a47513d3d2d313336313636303934352e313762623839653364666434626632323834323734323538373333392e676966",
            "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/9b6b709e-e8d8-4b23-bf16-ee50c693bb6b/d79zecp-e05dc7e0-c148-4b1c-be58-bae09d882e39.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85YjZiNzA5ZS1lOGQ4LTRiMjMtYmYxNi1lZTUwYzY5M2JiNmIvZDc5emVjcC1lMDVkYzdlMC1jMTQ4LTRiMWMtYmU1OC1iYWUwOWQ4ODJlMzkuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.pgMAf58klprYHElx1qfYOuZnPc2Apc8NgI2wdTEMNQk"
        ]
    },
    {
        name: "موسيقى",
        icon: "🎵",
        gifs: [
            "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif",
            "https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif",
            "https://media.giphy.com/media/xT0BKk9aPtLzKJiUi4/giphy.gif"
        ]
    }
];

// تصدير للاستخدام
if (typeof window !== 'undefined') {
    window.gifCategories = gifCategories;
}