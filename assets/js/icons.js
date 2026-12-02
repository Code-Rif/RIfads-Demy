const anushilonIconMap = {"??":"book", "??":"book", "??":"book", "??":"search","📚": "book", "📖": "book", "📘": "book", "🎓": "book", "🏦": "bank", "🇧🇩": "bank", "💻": "code", "🐍": "code", "✅": "check", "✔️": "check", "✔": "check", "☑️": "check", "📊": "chart", "📈": "chart", "📉": "chart", "📄": "file", "📝": "file", "▶️": "play", "▶": "play", "📹": "play", "🎥": "play", "📥": "download", "📦": "grid", "💡": "bulb", "🧠": "bulb", "👥": "users", "👋": "users", "⭐": "star", "🌟": "star", "📱": "phone", "🏆": "award", "🎉": "award", "💬": "chat", "💼": "briefcase", "⏳": "clock", "⏱️": "clock", "⏰": "clock", "❌": "close", "⬅️": "left", "⬅": "left", "❮": "left", "❯": "right", "🌙": "moon", "☀️": "sun", "❤️": "heart", "❤": "heart", "🔄": "refresh", "⚠️": "alert", "🗑️": "delete", "🌐": "globe", "🔥": "spark", "⚡": "spark", "🚀": "spark", "🎯": "spark", "🎨": "spark"};
function refreshAnushilonIcons(root = document.body) {
 const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
 const nodes = [];
 while (walker.nextNode()) nodes.push(walker.currentNode);
 for (const node of nodes) {
  if (node.parentElement.closest('script, style, svg, textarea, .mcq-question, .mcq-options, .mcq-item, .explain, .mistake-item')) continue;
  const keys = Object.keys(anushilonIconMap).filter(key => node.data.includes(key));
  if (!keys.length) continue;
  const pattern = new RegExp(keys.sort((a,b) => b.length-a.length).join('|'), 'gu');
  const fragment = document.createDocumentFragment(); let last = 0;
  for (const match of node.data.matchAll(pattern)) {
   fragment.append(node.data.slice(last, match.index));
   const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
   svg.setAttribute('class', 'an-icon'); svg.setAttribute('aria-hidden', 'true');
   const use = document.createElementNS(svg.namespaceURI, 'use');
   use.setAttribute('href', 'assets/brand/icons.svg#' + anushilonIconMap[match[0]]);
   svg.append(use); fragment.append(svg); last = match.index + match[0].length;
  }
  fragment.append(node.data.slice(last)); node.replaceWith(fragment);
 }
}
refreshAnushilonIcons();
let anIconFrame;
const anIconObserver = new MutationObserver(() => {
 if (anIconFrame) return;
 anIconFrame = requestAnimationFrame(() => {
  anIconFrame = null; anIconObserver.disconnect(); refreshAnushilonIcons();
  anIconObserver.observe(document.body, {childList:true, characterData:true, subtree:true});
 });
});
anIconObserver.observe(document.body, {childList:true, characterData:true, subtree:true});
