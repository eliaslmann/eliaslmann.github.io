// Scripture selections from BibleProject, The Road to Christmas:
// https://www.bible.com/reading-plans/78620-bibleproject-the-road-to-christmas
// Array index 0 is December 1, 2026.
const dailyReadings = [
  ["John 1:1–4", "John 1:14–18", "Hebrews 1:1–3"],
  ["Daniel 7:13–14", "Mark 10:42–45", "Mark 14:60–62"],
  ["Psalm 130:1–5", "Isaiah 40:21–22", "Isaiah 40:28–31", "1 Peter 1:3–9"],
  ["John 15:1–5", "Romans 11:17–24", "Revelation 22:1–5"],
  ["Genesis 49:10", "Micah 5:2–4", "Isaiah 11:1–9"],
  ["John 1:1–5", "John 1:14–18", "1 Corinthians 6:19", "Ephesians 2:17–22"],
  ["Isaiah 9:6–7", "Luke 2:8–16", "Matthew 5:9"],
  ["Isaiah 52:7–10", "Matthew 4:23–24", "Matthew 18:1–5"],
  ["Ezekiel 37:1–14", "John 7:37–38"],
  ["Matthew 7:13–27"],
  ["Exodus 34:5–6", "Psalm 136:1–9", "Psalm 136:25–26"],
  ["Habakkuk 3:17–19", "Isaiah 61:1–4", "John 16:16–22"],
  ["Colossians 1:15–20", "Philippians 2:5–11"],
  ["Luke 1:39–55"],
  ["Matthew 6:1–13"],
  ["Genesis 3:1–7", "Isaiah 51:9–11", "Romans 12:17–21"],
  ["Matthew 5:17–20", "Romans 13:8–10"],
  ["1 Corinthians 13", "John 15:12–17"],
  ["Exodus 6:6–8", "Luke 1:57–79"],
  ["Matthew 6:19–34", "Luke 18:18–24"],
  ["John 3:14–17", "John 10:27–28", "John 11:25–27"],
  ["Matthew 6:9–13", "Luke 11:1–13"],
  ["John 1:1–18"],
  ["Luke 2:1–20"]
];
let renderedReadingDay;
const weeks = ["First", "Second", "Third", "Fourth"];
// Advent collects, Book of Common Prayer (2019), for devotional worship.
// Source: https://bcp2019.anglicanchurch.net/wp-content/uploads/2021/12/55-Collects-of-the-Christian-Year-12.15.2021.pdf
const collects = [
  "Almighty God, give us grace to cast away the works of darkness, and put on the armor of light, now in the time of this mortal life in which your Son Jesus Christ came to visit us in great humility; that in the last day, when he shall come again in his glorious majesty to judge both the living and the dead, we may rise to the life immortal; through him who lives and reigns with you and the Holy Spirit, one God, now and for ever. Amen.",
  "Blessed Lord, who caused all Holy Scriptures to be written for our learning: Grant us so to hear them, read, mark, learn, and inwardly digest them, that by patience and the comfort of your holy Word we may embrace and ever hold fast the blessed hope of everlasting life, which you have given us in our Savior Jesus Christ; who lives and reigns with you and the Holy Spirit, one God, for ever and ever. Amen.",
  "O Lord Jesus Christ, you sent your messengers the prophets to preach repentance and prepare the way for our salvation: Grant that the ministers and stewards of your mysteries may likewise make ready your way, by turning the hearts of the disobedient toward the wisdom of the just, that at your second coming to judge the world, we may be found a people acceptable in your sight; for with the Father and the Holy Spirit you live and reign, one God, now and for ever. Amen.",
  "Stir up your power, O Lord, and with great might come among us; and as we are sorely hindered by our sins from running the race that is set before us, let your bountiful grace and mercy speedily help and deliver us; through Jesus Christ our Lord, to whom, with you and the Holy Spirit, be honor and glory, now and for ever. Amen."
];

const readings = document.getElementById("readings");
const collect = document.getElementById("collect");
const dayPicker = document.getElementById("reading-day");
const previousDay = document.getElementById("previous-day");
const nextDay = document.getElementById("next-day");
let selectedDay;

for (let day = 1; day <= dailyReadings.length; day++) {
  const option = document.createElement("option");
  option.value = day;
  option.textContent = `December ${day}`;
  dayPicker.append(option);
}

function updateDevotional() {
  const now = new Date();
  const today = now.getDate();
  const inSeason = now.getFullYear() === 2026 && now.getMonth() === 11 && today <= dailyReadings.length;
  const day = selectedDay ?? (inSeason ? today : 1);
  if (day === renderedReadingDay) return;

  const references = dailyReadings[day - 1];
  const link = document.createElement("a");
  for (const reference of references) {
    const line = document.createElement("span");
    line.className = "reading-line";
    line.textContent = reference;
    link.append(line);
  }
  const query = references.join("; ").replaceAll("–", "-");
  link.href = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(query)}&version=ESV`;
  readings.replaceChildren(link);

  const week = day < 6 ? 0 : day < 13 ? 1 : day < 20 ? 2 : 3;
  document.getElementById("collect-title").textContent = `${weeks[week]} Sunday of Advent`;
  document.getElementById("collect-text").textContent = collects[week];
  document.getElementById("today").textContent = `December ${day}, 2026`;
  dayPicker.value = day;
  previousDay.disabled = day === 1;
  nextDay.disabled = day === dailyReadings.length;
  renderedReadingDay = day;
}

function showDay(day) {
  selectedDay = day;
  updateDevotional();
}

dayPicker.addEventListener("change", () => showDay(Number(dayPicker.value)));
previousDay.addEventListener("click", () => showDay(renderedReadingDay - 1));
nextDay.addEventListener("click", () => showDay(renderedReadingDay + 1));

updateDevotional();
readings.hidden = false;
collect.hidden = false;
document.getElementById("day-navigation").hidden = false;

// Keep the default day current until the reader chooses a day.
setInterval(updateDevotional, 30_000);
document.addEventListener("visibilitychange", updateDevotional);
window.addEventListener("focus", updateDevotional);
