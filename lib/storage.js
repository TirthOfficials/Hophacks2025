const KEY = "jhu-hunt-found";


export function loadFound() {
if (typeof window === "undefined") return new Set();
try {
const raw = window.localStorage.getItem(KEY);
if (!raw) return new Set();
return new Set(JSON.parse(raw));
} catch {
return new Set();
}
}


export function saveFound(set) {
if (typeof window === "undefined") return;
try {
window.localStorage.setItem(KEY, JSON.stringify([...set]));
} catch {}
}