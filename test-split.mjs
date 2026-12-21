function splitSentences(title) {
  const raw = String(title || '').replace(/\s+/g, ' ').trim();
  if (!raw) return [];
  return raw.split(/\s+[-–—]\s+|[：，！？、；。!?❗❕⁉❓]/).map(s => s.trim()).filter(Boolean);
}
const cases = [
  "Brother Said 'Pack Your Desk' - By 8 AM His Company Had No Lease",
  'Spider-Man 02',
  '你听得懂我的英语，但听不懂其他人。以下是原因！You Understand My English',
  '百家讲坛之易中天品三国第51集',
  '不为人知的故事 EP01'
];
for (const c of cases) console.log(JSON.stringify(splitSentences(c)), '|', c);
