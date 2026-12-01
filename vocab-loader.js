// Shared helpers: load vocab.json, group it into sections of 25 words and
// keep the chosen translation language (Uzbek by default) in localStorage.

export const WORDS_PER_SECTION = 25;
const LANG_KEY = 'lang';

export function getLang() {
    return localStorage.getItem(LANG_KEY) === 'ru' ? 'ru' : 'uz';
}

export function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang === 'ru' ? 'ru' : 'uz');
}

export function langName(lang = getLang()) {
    return lang === 'ru' ? 'Русский' : "O'zbekcha";
}

/** Translation of a word in the currently chosen language. */
export function translation(word, lang = getLang()) {
    return lang === 'ru' ? word.RU : word.UZ;
}

/**
 * Loads vocab.json and returns [{ number, words }] with 25 words per section,
 * following the order the words appear in the file.
 */
export async function loadSections() {
    const response = await fetch('vocab.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load vocab.json (HTTP ${response.status})`);

    const data = await response.json();
    const flat = Object.keys(data)
        .sort((a, b) => Number(a) - Number(b))
        .flatMap(key => (Array.isArray(data[key]) ? data[key] : []))
        .filter(item => item && item.word);

    // Stable unique id per word, used to pair the two sides in the match game.
    const words = flat.map((item, index) => ({ ...item, id: index + 1 }));

    const sections = [];
    for (let i = 0; i < words.length; i += WORDS_PER_SECTION) {
        sections.push({
            number: sections.length + 1,
            words: words.slice(i, i + WORDS_PER_SECTION),
        });
    }
    return sections;
}

export function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function loadErrorMarkup() {
    return `
        <strong>Couldn't load vocab.json.</strong>
        If you opened this page directly from disk, start a small local server in this
        folder (<code>python3 -m http.server</code>) and open
        <code>http://localhost:8000</code> instead.
    `;
}
