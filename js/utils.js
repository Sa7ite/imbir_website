// utils.js
export class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static animateElement(element, animation, duration = 300) {
        return new Promise(resolve => {
            element.style.animation = `${animation} ${duration}ms ease`;
            setTimeout(() => {
                element.style.animation = '';
                resolve();
            }, duration);
        });
    }

    static shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    static getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    static formatDate(date) {
        return new Date(date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    static scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    static isMobile() {
        return window.innerWidth <= 768;
    }
}

export const MODAL_CONFIG = {
    animationDuration: 300,
    escKey: 'Escape',
    bodyOverflowHidden: 'hidden',
    bodyOverflowAuto: 'auto'
};

export const MAGAZINE_QUOTES = [
    {
        id: 1,
        name: "David Bowie",
        role: "Музыкант, Актёр",
        quote: "Я не знаю, куда иду дальше, но обещаю, это не будет скучно.",
        year: "1972",
        color: "#8D6E63"
    },
    {
        id: 2,
        name: "Björk",
        role: "Певица, Автор песен",
        quote: "Чем страннее и сюрреалистичнее становится, тем я счастливее.",
        year: "1993",
        color: "#5D4037"
    },
    {
        id: 3,
        name: "Frank Ocean",
        role: "Певец, Автор песен",
        quote: "Работай в тишине, пусть твой успех будет твоим шумом.",
        year: "2012",
        color: "#BCAAA4"
    },
    {
        id: 4,
        name: "Kanye West",
        role: "Рэпер, Продюсер",
        quote: "Я Уорхол. Я самый влиятельный артист нашего поколения.",
        year: "2013",
        color: "#3E2723"
    },
    {
        id: 5,
        name: "Lana Del Rey",
        role: "Певица, Автор песен",
        quote: "Я всегда была необычной девочкой. Мама говорила, что у меня душа хамелеона.",
        year: "2014",
        color: "#8D6E63"
    },
    {
        id: 6,
        name: "Tyler, The Creator",
        role: "Рэпер, Продюсер",
        quote: "Красота жизни в том, что она не идеальна. Именно несовершенства делают её прекрасной.",
        year: "2017",
        color: "#5D4037"
    },
    {
        id: 7,
        name: "FKA twigs",
        role: "Певица, Танцовщица",
        quote: "Я не пытаюсь быть идеальной. Я пытаюсь быть интересной.",
        year: "2019",
        color: "#BCAAA4"
    },
    {
        id: 8,
        name: "Arca",
        role: "Продюсер, Музыкант",
        quote: "Я хочу создавать миры, которых ещё не существует.",
        year: "2020",
        color: "#3E2723"
    },
    {
        id: 9,
        name: "ROSALÍA",
        role: "Певица, Автор песен",
        quote: "Фламенко — это не просто музыка, это способ понимания жизни.",
        year: "2018",
        color: "#8D6E63"
    },
    {
        id: 10,
        name: "Radiohead",
        role: "Рок-группа",
        quote: "Просто потому что ты чувствуешь это, не значит, что это есть.",
        year: "1997",
        color: "#5D4037"
    },
    {
        id: 11,
        name: "Amy Winehouse",
        role: "Певица, Автор песен",
        quote: "Я не думаю, что когда-либо смогу написать счастливую песню. Я не такая.",
        year: "2006",
        color: "#BCAAA4"
    },
    {
        id: 12,
        name: "Kendrick Lamar",
        role: "Рэпер, Автор песен",
        quote: "Если Бог сделал вас лучшим в своём деле, не делайте это бесплатно.",
        year: "2015",
        color: "#3E2723"
    }
];

export const FUN_FACTS = [
    "Битлз продали более 600 миллионов пластинок по всему миру.",
    "Самая короткая песня в истории — «You Suffer» группы Napalm Death длится 1.316 секунды.",
    "Королева Елизавета II является единственным человеком в Великобритании, которому не нужен паспорт.",
    "Музыка Моцарта может улучшить умственные способности — это называется «Эффект Моцарта».",
    "The Beatles изначально назывались The Quarrymen.",
    "Самая дорогая гитара в мире — Fender Stratocaster Джими Хендрикса, проданная за $2 миллиона.",
    "Музыка активирует почти все области мозга.",
    "Самый долгий концерт длился 453 часа (почти 19 дней).",
    "Барабанщик группы Nirvana Дейв Грол позже основал Foo Fighters.",
    "Песня «Happy Birthday» является самой узнаваемой песней на английском языке."
];

export const SEARCH_ARTICLES = [
    {
        id: 'article1',
        title: 'Easy Life',
        excerpt: 'Британская группа, чьи песни звучат в FIFA и Fortnite.',
        content: 'Британская музыкальная группа. Была сформирована в 2017 году...',
        tags: ['британская', 'инди', 'fifa', 'fortnite']
    },
    {
        id: 'article2',
        title: 'Dominic Fike',
        excerpt: 'От домашнего ареста к "Эйфории" и FIFA.',
        content: 'Началом карьеры американского поп исполнителя можно считать 2017 год...',
        tags: ['американский', 'поп', 'эйфория', 'fifa']
    },
    {
        id: 'article3',
        title: 'Everyone You Know',
        excerpt: 'Британский рэп-дуэт братьев Риса и Харви.',
        content: 'Британский музыкальный дуэт, состоящий из братьев Риса и Харви...',
        tags: ['британский', 'рэп', 'дуэт', 'кройдон']
    },
    {
        id: 'article4',
        title: 'The Score',
        excerpt: 'Американский инди-рок дуэт из Нью-Йорка.',
        content: 'Американский инди-рок дуэт из Нью-Йорка, основанный в 2015 году...',
        tags: ['американский', 'инди-рок', 'мотивационная']
    },
    {
        id: 'article5',
        title: 'NF',
        excerpt: 'Американский христианский хип-хоп исполнитель.',
        content: 'NF (Натан Джон Фойерштайн) — американский христианский хип-хоп исполнитель...',
        tags: ['американский', 'хип-хоп', 'христианский', 'ментальное здоровье']
    },
    {
        id: 'article6',
        title: 'Ocean Wisdom',
        excerpt: 'Британский рэпер, известный быстрым флоу.',
        content: 'Ocean Wisdom (Олли Уиздом) — британский рэпер из Брайтона...',
        tags: ['британский', 'рэп', 'быстрый', 'гиннесс']
    },
    {
        id: 'article7',
        title: 'Foals',
        excerpt: 'Британская инди-рок группа из Оксфорда.',
        content: 'Foals — британская инди-рок группа из Оксфорда, образованная в 2005 году...',
        tags: ['британский', 'инди-рок', 'оксфорд', 'культовая']
    },
    {
        id: 'article8',
        title: 'G-Eazy',
        excerpt: 'Американский рэпер и продюсер из Калифорнии.',
        content: 'G-Eazy (Джеральд Эрл Гиллум) — американский рэпер, продюсер и автор песен...',
        tags: ['американский', 'рэп', 'калифорния', 'коммерческий']
    },
    {
        id: 'article9',
        title: 'Kaleo',
        excerpt: 'Исландская блюз-рок группа.',
        content: 'Kaleo — исландская блюз-рок группа, образованная в 2012 году в Рейкьявике...',
        tags: ['исландская', 'блюз-рок', 'рейкьявик']
    },
    {
        id: 'article10',
        title: 'Still Woozy',
        excerpt: 'Американский инди-поп музыкант.',
        content: 'Still Woozy (Свен Гамскё) — американский инди-поп музыкант и продюсер...',
        tags: ['американский', 'инди-поп', 'тикток', 'экспериментальный']
    },
    {
        id: 'article11',
        title: 'Arrested Youth',
        excerpt: 'Американский альтернативный рок проект.',
        content: 'Arrested Youth — американский музыкальный проект, созданный Яном Джонсоном...',
        tags: ['американский', 'альтернативный рок', 'социальный']
    }
];

export const FEED_CONFIG = {
    quotesPerPage: 3,
    factChangeInterval: 10000
};