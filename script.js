'use strict';
const $ = s => document.querySelector(s),
    $$ = s => [...document.querySelectorAll(s)];
const stack = {
    software: {
        heading: 'Software & web development',
        description: 'Creating web applications, backend services and interfaces.',
        skills: [
            ['{ }', 'Java'],
            ['K', 'Kotlin'],
            ['S', 'Spring Boot'],
            ['L', 'Laravel'],
            ['PHP', 'PHP'],
            ['Py', 'Python'],
            ['5', 'HTML5'],
            ['#', 'CSS3']
        ]
    },
    hardware: {
        heading: 'Hardware & IoT',
        description: 'Working with connected microcontrollers, firmware and real-world sensor data.',
        skills: [
            ['∞', 'Arduino'],
            ['C++', 'C++'],
            ['▦', 'ESP32'],
            ['≈', 'Water sensors']
        ]
    },
    cloud: {
        heading: 'Cloud & system architecture',
        description: 'Connecting the device, backend and data layers into a unified system.',
        skills: [
            ['☁', 'ThingSpeak'],
            ['▤', 'MySQL'],
            ['⌘', 'System architecture'],
            ['⇄', 'Data streaming']
        ]
    }
};

function make(tag, cls, txt) {
    let e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
}

function showStack(key, update = false) {
    let d = stack[key];
    if (!d || !$('#stack-detail')) return;
    $$('[data-stack]').forEach(b => {
        b.setAttribute('aria-selected', String(b.dataset.stack === key));
        b.tabIndex = b.dataset.stack === key ? 0 : -1
    });
    let target = $('#stack-detail');
    target.replaceChildren(make('h3', '', d.heading), make('p', '', d.description));
    let list = make('div', 'skill-grid');
    d.skills.forEach(([icon, label]) => {
        let skill = make('span', 'skill');
        skill.append(make('b', '', icon), document.createTextNode(label));
        list.append(skill)
    });
    target.append(list);
    if (update) {
        let u = new URL(location.href);
        u.searchParams.set('orbit', key);
        history.replaceState(null, '', u);
    }
}
if ($('#stack-detail')) {
    const key = new URLSearchParams(location.search).get('orbit');
    showStack(Object.prototype.hasOwnProperty.call(stack, key) ? key : 'software');
}
$$('[data-stack]').forEach((b, i) => {
    b.addEventListener('click', () => showStack(b.dataset.stack, true));
    b.addEventListener('keydown', e => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
            e.preventDefault();
            const tabs = $$('[data-stack]');
            let next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + tabs.length) % tabs.length;
            showStack(tabs[next].dataset.stack, true);
            tabs[next].focus();
        }
    })
});
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => {
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-pressed', String(x === b));
    });
    $$('.project').forEach(p => p.hidden = b.dataset.filter !== 'all' && p.dataset.category !== b.dataset.filter)
}));
$$('[data-close]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.close).close()));
$$('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target === d) {
        let r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close()
    }
}));
const navMenu = $('#menu'),
    menuToggle = $('#menu-toggle');
menuToggle.addEventListener('click', () => {
    let open = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰'
});
$$('nav a').forEach(a => a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰'
}));

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $('#theme').textContent = theme === 'dark' ? '☾' : '☀';
    $('#theme').setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
    try {
        localStorage.setItem('wyn-theme', theme)
    } catch {}
}
let savedTheme;
try {
    savedTheme = localStorage.getItem('wyn-theme')
} catch {}
setTheme(savedTheme === 'light' ? 'light' : 'dark');
let themeBusy = false,
    veilSwap, veilFinish;

function changeTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const veil = $('#theme-veil');
    if (themeBusy) return;
    if (!veil || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTheme(next);
        return
    }
    themeBusy = true;
    veil.dataset.target = next;
    veil.classList.remove('flowing');
    void veil.offsetWidth;
    veil.classList.add('flowing');
    veilSwap = setTimeout(() => {
        setTheme(next)
    }, 305);
    veilFinish = setTimeout(() => {
        veil.classList.remove('flowing');
        themeBusy = false
    }, 730);
}
$('#theme').addEventListener('click', changeTheme);
window.addEventListener('pageshow', e => {
    if (e.persisted) {
        clearTimeout(veilSwap);
        clearTimeout(veilFinish);
        $('#theme-veil')?.classList.remove('flowing');
        themeBusy = false;
        try {
            setTheme(localStorage.getItem('wyn-theme') === 'light' ? 'light' : 'dark')
        } catch {}
    }
});
let toastTimer;

function toast(msg) {
    let t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500)
}
$('#copy-email')?.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('gwynrois24@gmail.com');
        toast('Email copied! ✦')
    } catch {
        toast('Email: gwynrois24@gmail.com')
    }
});
const commands = [
    ['Home', 'index.html'],
    ['Projects', 'projects.html'],
    ['Tech stack', 'skills.html'],
    ['About me', 'about.html'],
    ['Contact', 'contact.html'],
    ['Playground', 'playground.html'],
    ['EnviroFlow Detect', 'enviroflow.html'],
    ['SchoolElect', 'schoolelect.html'],
    ['IT Help Desk', 'helpdesk.html'],
    ['Bibliothèque', 'bibliotheque.html'],
    ['Toggle theme', 'theme'],
    ['Open GitHub', 'github']
];

function commandResults(query = '') {
    let box = $('#command-items');
    box.replaceChildren();
    let items = commands.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()));
    items.forEach(([name, key]) => {
        let b = make('button', '', name);
        b.addEventListener('click', () => {
            $('#command-dialog').close();
            if (key === 'theme') $('#theme').click();
            else if (key === 'github') window.open('https://github.com/aVeryTinySoapy', '_blank', 'noopener');
            else travelTo(key);
        });
        box.append(b)
    });
    if (!items.length) box.append(make('p', 'muted', 'No matching destinations.'));
}

function openCommands() {
    if (!$('#command-dialog').open) {
        $('#command-dialog').showModal();
        $('#command-search').value = '';
        commandResults();
        $('#command-search').focus()
    }
}
$('#cmd')?.addEventListener('click', openCommands);
$('#command-search').addEventListener('input', e => commandResults(e.target.value));
$('#command-search').addEventListener('keydown', e => {
    if (e.key === 'Enter') $('#command-items button')?.click()
});
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCommands()
    }
});
const terminal = $('#terminal-output');
const fortunes = [{
        name: 'The Moonlit Cat',
        symbol: '☾',
        omen: 'The quietest idea in your head might be the one worth exploring.',
        charm: 'Lavender moonlight',
        quest: 'Make time for one tiny curiosity.'
    },
    {
        name: 'The Wandering Book',
        symbol: '▤',
        omen: 'A little unexpected discovery may brighten an ordinary day.',
        charm: 'A bookmark',
        quest: 'Read one page of something unfamiliar.'
    },
    {
        name: 'The Glitch Fairy',
        symbol: '✧',
        omen: 'Not every bug is a disaster. Some are clues in disguise.',
        charm: 'A purple pixel',
        quest: 'Take a break before your next debugging session.'
    },
    {
        name: 'The Tiny Planet',
        symbol: '◉',
        omen: 'Small steps have their own gravity.',
        charm: 'A pocket-sized star',
        quest: 'Choose one small thing you can finish today.'
    },
    {
        name: 'The Cozy Spell',
        symbol: '♡',
        omen: 'Rest is part of the adventure, not the end of it.',
        charm: 'A warm mug',
        quest: 'Give yourself a quiet moment.'
    },
    {
        name: 'The Forest Door',
        symbol: '✿',
        omen: 'A new path begins with asking a different question.',
        charm: 'A mossy leaf',
        quest: 'Write down an idea you have been saving.'
    },
    {
        name: 'The Unbothered Cat',
        symbol: '♧',
        omen: 'Mochi refuses to panic over unfinished side quests.',
        charm: 'A soft blanket',
        quest: 'Celebrate one little win.'
    }
];
const bookShelf = [{
        title: 'A Psalm for the Wild-Built',
        author: 'Becky Chambers',
        genre: 'cozy',
        note: 'A tea monk and a robot wander together through a gentle, reflective future.'
    },
    {
        title: 'The Tea Dragon Society',
        author: 'K. O’Neill',
        genre: 'cozy',
        note: 'A tender illustrated fantasy about caring for tiny tea dragons and making friends.'
    },
    {
        title: 'Howl’s Moving Castle',
        author: 'Diana Wynne Jones',
        genre: 'fantasy',
        note: 'A wonderfully chaotic enchanted castle, a curse, and a very dramatic wizard.'
    },
    {
        title: 'The Hobbit',
        author: 'J. R. R. Tolkien',
        genre: 'fantasy',
        note: 'A reluctant little adventurer, enormous landscapes, and the comforts of home.'
    },
    {
        title: 'The Borrowers',
        author: 'Mary Norton',
        genre: 'fantasy',
        note: 'A hidden miniature civilization improvises a life beneath the human world.'
    },
    {
        title: 'Piranesi',
        author: 'Susanna Clarke',
        genre: 'fantasy',
        note: 'An atmospheric mystery set within a vast, strange house filled with statues and tides.'
    },
    {
        title: 'Project Hail Mary',
        author: 'Andy Weir',
        genre: 'sci-fi',
        note: 'An inventive space mystery full of scientific problem-solving and an unusual friendship.'
    },
    {
        title: 'The Long Way to a Small, Angry Planet',
        author: 'Becky Chambers',
        genre: 'sci-fi',
        note: 'A found-family space crew explores the everyday wonder of a diverse galaxy.'
    },
    {
        title: 'The Little Prince',
        author: 'Antoine de Saint-Exupéry',
        genre: 'cozy',
        note: 'A small traveler encounters strange worlds in a thoughtful illustrated fable.'
    }
];
const jokes = ['Why did the developer go outside? To get some fresh arrays.', 'Mochi has 99 problems and most are dangling strings.', 'My code works. I do not know why. My code breaks. I do not know why.', 'A programmer’s favorite place to nap? The cache.', 'There are two kinds of bugs: the ones I understand and the ones Mochi is chasing.'];
let lastFortune = -1,
    lastBook = null,
    commandHistory = [],
    historyPos = 0;

function choose(items) {
    return items[Math.floor(Math.random() * items.length)]
}

function terminalText(text, cls = '') {
    terminal.append(make('p', cls, text))
}

function terminalCard(title, eyebrow, description, extra, symbol) {
    let card = make('div', 'terminal-card');
    let label = make('div', 'terminal-card-label', eyebrow),
        h = make('strong', '', symbol + ' ' + title);
    card.append(label, h, make('p', '', description));
    if (extra) card.append(make('p', 'terminal-card-note', extra));
    terminal.append(card)
}

function drawFortune() {
    let i = Math.floor(Math.random() * fortunes.length);
    if (i === lastFortune) i = (i + 1) % fortunes.length;
    lastFortune = i;
    let f = fortunes[i];
    terminalCard(f.name, '🔮 THE CRYSTAL CAT · a playful reading', f.omen, 'Lucky charm: ' + f.charm + '\nTiny quest: ' + f.quest + '\nFor fun, not a prediction.', f.symbol);
}

function recommendBook(genre) {
    const aliases = {
        'scifi': 'sci-fi',
        'science fiction': 'sci-fi',
        'cozy fantasy': 'cozy'
    };
    genre = aliases[genre] || genre;
    if (genre && !bookShelf.some(b=>b.genre===genre)) {
        terminalText('Choose a mood: books cozy, fantasy, romantasy, romance, mystery, sci-fi, literary, or self-help.', 'muted');
        return
    }
    let pool = bookShelf.filter(b => !genre || b.genre === genre);
    let fresh = pool.filter(b => b.title !== lastBook);
    let b = choose(fresh.length ? fresh : pool);
    lastBook = b.title;
    terminalCard(b.title, '📚 BOOK NOOK · ' + b.genre.toUpperCase(), b.author + '\n' + b.note, 'Try books ' + (genre || 'fantasy') + ' for another.', '✦');
}

function runCommand(raw) {
    if (!terminal) return;
    let clean = raw.trim();
    if (!clean) return;
    let [cmd, ...args] = clean.toLowerCase().split(/\s+/), arg = args.join(' ');
    commandHistory.push(clean);
    historyPos = commandHistory.length;
    terminalText('wyn@space:~$ ' + clean, 'terminal-prompt');
    let result;
    switch (cmd) {
        case 'help':
            result = 'EXPLORE: whoami · skills · projects · contact · open [page]\nFUN: fortune · books [genre] · cat · roll · 8ball [question] · joke · tea · treat · nap · play · stargaze · secret\nSYSTEM: ls · theme · clear';
            break;
        case 'whoami':
            result = 'Wyn / smolSiopao / aVeryTinySoapy\nIT graduate • software, hardware & cloud • purple enthusiast';
            break;
        case 'skills':
            result = 'Java, Spring Boot, Kotlin, Laravel, Python, HTML/CSS, Arduino, C++, ESP32, ThingSpeak';
            break;
        case 'projects':
            result = 'EnviroFlow Detect • SchoolElect • IT Help Desk • Bibliothèque\nType open projects to see more.';
            break;
        case 'contact':
            result = 'Email: gwynrois24@gmail.com\nGitHub: github.com/aVeryTinySoapy';
            break;
        case 'fortune':
        case 'tarot':
        case 'crystal':
            drawFortune();
            break;
        case 'book':
        case 'books':
            recommendBook(arg);
            break;
        case 'cat':
        case 'mochi':
            petCat();
            result = choose(['Mochi says: mrrp! You are now officially a friend. ♡', 'Mochi is currently evaluating your keyboard as a sleeping spot.', 'Mochi says: treats first, code later.', 'Mochi is inspecting the source code. Results: 100% cozy.']);
            break;
        case 'roll':
            result = '🎲 Mochi rolled a ' + (Math.floor(Math.random() * 6) + 1) + '!';
            break;
        case '8ball':
            result = arg ? '🔮 The crystal cat whispers: ' + choose(['the stars say take your time.', 'a little curiosity will help.', 'the answer is currently napping.', 'ask again after a tea break.', 'the universe recommends checking the facts.']) + ' (just for fun)' : 'Ask a playful question, e.g. 8ball is Mochi secretly a wizard?';
            break;
        case 'joke':
            result = choose(jokes);
            break;
        case 'treat':
            result = careMochi('treat');
            break;
        case 'nap':
            result = careMochi('nap');
            break;
        case 'play':
            result = careMochi('play');
            break;
        case 'stargaze':
            result = choose(['✧ A little lavender comet crosses the sky.','✦ Mochi discovered a constellation shaped like a fish.','☾ The moon is keeping an eye on your unfinished side quests.']);
            break;
        case 'tea':
            result = choose(['☕ A virtual cup of lavender tea for you.', '☕ Tonight’s imaginary special: honey milk tea with a sprinkle of stars.', '☕ Tea break! Take a breath, stretch, and put the code aside for a moment.']);
            break;
        case 'secret':
            result = 'You found a tiny secret! ✧\nMochi’s lore: guardian of the bookshelf, keyboard napper, collector of purple pixels.\nTry 8ball is mochi a wizard?';
            petCat();
            break;
        case 'ls':
            result = 'home/ projects/ toolbox/ about/ playground/ contact/ crystal-cat/ book-nook/';
            break;
        case 'open': {
            const targets = {
                home: 'index.html',
                projects: 'projects.html',
                skills: 'skills.html',
                toolbox: 'skills.html',
                about: 'about.html',
                contact: 'contact.html', playground: 'playground.html'
            };
            if (Object.prototype.hasOwnProperty.call(targets, arg)) {
                result = 'Opening ' + arg + '…';
                setTimeout(() => travelTo(targets[arg]), 200)
            } else result = 'Available pages: open home, open projects, open skills, open about, open playground, open contact.';
            break
        }
        case 'theme':
            changeTheme();
            result = 'A lavender veil approaches… ✧';
            break;
        case 'clear':
            terminal.replaceChildren(make('p', 'muted', 'Terminal cleared. Type help.'));
            break;
        default:
            result = 'That spell isn’t in my little spellbook. Type help for the available commands.';
    }
    if (result) terminalText(result);
    terminal.scrollTop = terminal.scrollHeight;
}
$('#terminal-form')?.addEventListener('submit', e => {
    e.preventDefault();
    let i = $('#terminal-input');
    runCommand(i.value);
    i.value = '';
});
$$('[data-command]').forEach(b => b.addEventListener('click', () => runCommand(b.dataset.command)));
$('#terminal-input')?.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        if (!commandHistory.length) return;
        e.preventDefault();
        historyPos = Math.max(0, Math.min(commandHistory.length, historyPos + (e.key === 'ArrowUp' ? -1 : 1)));
        e.currentTarget.value = commandHistory[historyPos] || '';
        e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length)
    }
});
$('#clear-terminal')?.addEventListener('click', () => terminal.replaceChildren(make('p', 'muted', 'Terminal cleared. Type help.')));
$('#year').textContent = new Date().getFullYear();
const canvas = $('#stars'),
    ctx = canvas.getContext('2d'),
    reduce = matchMedia('(prefers-reduced-motion: reduce)');
let particles = [],
    pointer = {
        x: -9999,
        y: -9999
    },
    width, height, frame = 0;

function resize() {
    width = innerWidth;
    height = innerHeight;
    let dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({
        length: Math.min(95, Math.round(width * height / 20000))
    }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + .3,
        phase: Math.random() * 6.28
    }));
}

function paint() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    let light = document.documentElement.dataset.theme === 'light';
    for (let p of particles) {
        let alpha = .18 + .4 * (.5 + .5 * Math.sin(frame * .012 + p.phase));
        ctx.fillStyle = light ? 'rgba(104,57,180,' + alpha + ')' : 'rgba(194,156,255,' + alpha + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduce.matches) {
            let dist = Math.hypot(pointer.x - p.x, pointer.y - p.y);
            if (dist < 120) {
                ctx.strokeStyle = 'rgba(175,129,255,' + (.18 * (1 - dist / 120)) + ')';
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.stroke();
            }
        }
    }
    frame++;
    if (!reduce.matches) requestAnimationFrame(paint);
}
if (ctx) {
    resize();
    paint();
    window.addEventListener('resize', () => {
        resize();
        if (reduce.matches) paint()
    });
    window.addEventListener('pointermove', e => {
        pointer.x = e.clientX;
        pointer.y = e.clientY
    });
    window.addEventListener('pointerleave', () => {
        pointer.x = -9999;
        pointer.y = -9999
    });
    reduce.addEventListener('change', () => {
        if (!reduce.matches) paint()
    });
}

// A short space-themed transition between real, independently addressable pages.
// Preserve browser defaults for new tabs, downloads, history and assistive navigation.
let traveling = false,
    travelTimer;
const overlay = $('.space-transition'),
    motionQuery = matchMedia('(prefers-reduced-motion: reduce)');

function travelTo(target) {
    const url = new URL(target, location.href);
    if (url.origin !== location.origin || motionQuery.matches || !overlay) {
        location.assign(url.href);
        return
    }
    if (url.href === location.href) return;
    if (traveling) return;
    traveling = true;
    try {
        sessionStorage.setItem('wyn-travel', '1')
    } catch {}
    overlay.classList.remove('arriving');
    overlay.classList.add('departing');
    travelTimer = setTimeout(() => location.assign(url.href), 230);
}
document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
    const raw = a.getAttribute('href');
    if (!raw || raw.startsWith('#')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !['http:', 'https:'].includes(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault();
    travelTo(url.href);
});

function resetTravel() {
    clearTimeout(travelTimer);
    traveling = false;
    overlay?.classList.remove('departing', 'arriving')
}
window.addEventListener('pageshow', e => {
    if (e.persisted) {
        resetTravel();
        try {
            sessionStorage.removeItem('wyn-travel')
        } catch {}
    }
});
try {
    if (sessionStorage.getItem('wyn-travel')) {
        sessionStorage.removeItem('wyn-travel');
        if (!motionQuery.matches) {
            overlay.classList.add('arriving');
            setTimeout(() => overlay.classList.remove('arriving'), 530)
        }
    }
} catch {}

// A tiny companion: no external trackers, no audio, and no interference with links.
const kitty = $('#cat-companion'),
    kittyMessage = $('#cat-message'),
    kittySettings = $('#cat-settings'),
    heart = $('#cat-heart');
const kittyLines = ['mrrp! ♡', 'you made my day!', 'tiny paws, big dreams.', 'purr... keep coding!', 'thanks for visiting my human!', 'the bugs are not snacks. probably.'];
let kittyTimer, heartTimer, bubbleTimer, petCount = 0;

function petCat() {
    if (!kitty) return;
    petCount++;
    window.dispatchEvent(new Event('mochi-pet'));
    kittyMessage.textContent = kittyLines[(petCount - 1) % kittyLines.length];
    kittyMessage.hidden = false;
    kittyMessage.classList.remove('leaving');
    kittyMessage.classList.add('appearing');
    kitty.classList.remove('petting');
    void kitty.offsetWidth;
    kitty.classList.add('petting');
    $('#scene-happy')?.classList.add('visible');
    clearTimeout(kittyTimer);
    clearTimeout(bubbleTimer);
    kittyTimer = setTimeout(() => {
        kittyMessage.classList.remove('appearing');
        kittyMessage.classList.add('leaving');
        kitty.classList.remove('petting');
        $('#scene-happy')?.classList.remove('visible');
        bubbleTimer = setTimeout(() => {
            kittyMessage.hidden = true;
            kittyMessage.classList.remove('leaving')
        }, 220)
    }, 2600);
    if (!motionQuery.matches) {
        for (let i = 0; i < 4; i++) {
            const h = make('span', 'kitty-particle', i % 2 === 0 ? '♡' : '✧');
            h.style.setProperty('--drift', ((i - 1.5) * 13) + 'px');
            h.style.setProperty('--delay', (i * 65) + 'ms');
            kitty.append(h);
            setTimeout(() => h.remove(), 1050)
        }
    }
    if (heart) {
        heart.classList.remove('petted');
        void heart.offsetWidth;
        heart.classList.add('petted');
        clearTimeout(heartTimer);
        heartTimer = setTimeout(() => heart.classList.remove('petted'), 850)
    }
}
function bindPet(element) {
    if (!element) return;

    let startX, startY, lastTouch = 0;

    element.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    element.addEventListener('touchend', e => {
        const touch = e.changedTouches[0];

        const distance = Math.hypot(
            touch.clientX - startX,
            touch.clientY - startY
        );

        if (distance > 12) return;

        if (e.cancelable) e.preventDefault();

        lastTouch = Date.now();
        petCat();
    }, { passive: false });

    element.addEventListener('click', e => {
        if (e.detail !== 0 && Date.now() - lastTouch < 700) return;
        petCat();
    });
}

bindPet(kitty);
bindPet($('#pet-hero'));
bindPet($('#scene-cat'));
let sparkles = true;
try {
    sparkles = localStorage.getItem('wyn-sparkles') !== 'off'
} catch {}
kittySettings?.setAttribute('aria-pressed', String(sparkles));
kittySettings?.addEventListener('click', () => {
    sparkles = !sparkles;
    kittySettings.setAttribute('aria-pressed', String(sparkles));
    try {
        localStorage.setItem('wyn-sparkles', sparkles ? 'on' : 'off')
    } catch {}
    toast(sparkles ? 'Cursor sparkles on ✧' : 'Cursor sparkles off')
});
const fx = $('.cursor-fx');
let lastSpark = 0,
    lastX = 0,
    lastY = 0;
window.addEventListener('pointermove', e => {
    if (!fx || !sparkles || motionQuery.matches || e.pointerType === 'touch' || !matchMedia('(pointer:fine)').matches) return;
    let now = performance.now();
    if (now - lastSpark < 65 || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 7) return;
    lastSpark = now;
    lastX = e.clientX;
    lastY = e.clientY;
    let sparkle = make('span', 'cursor-spark', Math.random() > .5 ? '✦' : '✧');
    sparkle.style.left = (e.clientX - 11) + 'px';
    sparkle.style.top = (e.clientY + 8) + 'px';
    fx.append(sparkle);
    setTimeout(() => sparkle.remove(), 650);
}, {
    passive: true
});
const localClock = $('#local-clock');

function updateClock() {
    if (localClock) localClock.textContent = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(new Date()) + ' PHT'
}
if (localClock) {
    updateClock();
    setInterval(updateClock, 15000)
}