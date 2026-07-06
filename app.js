const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

let progress = Number(localStorage.getItem("dshProgress") || 0);
let theme = localStorage.getItem("theme") || "light";
document.documentElement.dataset.theme = theme;
updateProgress();

function openScreen(id){
  $$(".screen").forEach(s => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
}
$$("[data-open]").forEach(btn => btn.addEventListener("click", () => openScreen(btn.dataset.open)));

function addProgress(points=10){
  progress = Math.min(100, progress + points);
  localStorage.setItem("dshProgress", progress);
  updateProgress();
}
function updateProgress(){
  $("#progressText").textContent = progress + "%";
  $("#progressBar").style.width = progress + "%";
}
$$(".complete").forEach(btn => btn.addEventListener("click", () => addProgress(10)));

$("#themeBtn").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
});

const banks = {
  intro:[
    "In den letzten Jahren wird immer häufiger über ... diskutiert.",
    "Im vorliegenden Text geht es um die Frage, ob ...",
    "Der Text stellt sowohl Vorteile als auch Nachteile dar.",
    "Außerdem werden Gründe, Folgen oder Lösungen erläutert."
  ],
  gegen:[
    "Ein häufiges Argument gegen ... ist ...",
    "Viele Menschen befürchten, dass ...",
    "Wie im Text beschrieben wird, ...",
    "Als Beispiel nennt der Text ..."
  ],
  ueber:[
    "Auf der anderen Seite gibt es auch überzeugende Argumente für ...",
    "Trotz dieser Nachteile sprechen viele Gründe für ...",
    "Demgegenüber gibt es zahlreiche Vorteile von ..."
  ],
  pro:[
    "Ein wichtiges Argument für ... ist ...",
    "Dadurch können ...",
    "Wie im Text beschrieben wird, ...",
    "Laut der Statistik ...",
    "Ich stimme diesem Argument zu, weil ..."
  ],
  schluss:[
    "Zusammenfassend lässt sich sagen, dass ...",
    "Meiner Meinung nach überwiegen jedoch ...",
    "Denn ...",
    "Für die Zukunft wünsche ich mir, dass ..."
  ]
};
$$("[data-bank]").forEach(btn => btn.addEventListener("click", () => {
  $("#bankBox").innerHTML = banks[btn.dataset.bank].map(x => `<p>• ${x}</p>`).join("");
}));

$$(".answer").forEach(btn => btn.addEventListener("click", () => {
  const box = $("#quizFeedback");
  if(btn.dataset.correct === "true"){
    box.className = "ok";
    box.textContent = "Richtig. Diese Reihenfolge benutzt du für Hauptteil 2 und 3.";
    addProgress(15);
  } else {
    box.className = "bad";
    box.textContent = "Nicht richtig. Merke: Argument → Begründung → Bezug → Beleg → Zustimmung.";
  }
}));

$("#makeText").addEventListener("click", () => {
  const topic = $("#topic").value || "das Thema";
  const contra = $("#contra").value || "ein Nachteil";
  const pro1 = $("#pro1").value || "ein Vorteil";
  const pro2 = $("#pro2").value || "ein weiterer Vorteil";
  const opinion = $("#opinion").value === "pro" ? "Meiner Meinung nach überwiegen jedoch die Vorteile." : "Meiner Meinung nach überwiegen jedoch die Nachteile.";
  $("#output").value = `Titel: Sind ${topic} heute noch notwendig?

In den letzten Jahren wird immer häufiger über ${topic} diskutiert. Im vorliegenden Text geht es um die Frage, ob ${topic} heute noch notwendig sind. Der Text stellt sowohl die Vorteile als auch die Nachteile von ${topic} dar. Außerdem wird erklärt, warum manche Menschen ${topic} unterstützen und andere sie ablehnen.

Ein häufiges Argument gegen ${topic} ist ${contra}. Viele Menschen befürchten, dass dadurch Probleme entstehen können. Wie im Text beschrieben wird, gibt es Sorgen und Kritikpunkte zu diesem Thema. Als Beispiel nennt der Text mögliche Risiken oder negative Folgen.

Auf der anderen Seite gibt es auch überzeugende Argumente für ${topic}.

Ein wichtiges Argument für ${topic} ist ${pro1}. Dadurch können wichtige Verbesserungen erreicht werden. Wie im Text beschrieben wird, spielt dieser Aspekt eine große Rolle. Laut Statistik bzw. als Beispiel zeigt sich, dass dieses Argument nachvollziehbar ist. Ich stimme diesem Argument zu, weil es für viele Menschen wichtig sein kann.

Ein weiteres Argument für ${topic} ist ${pro2}. Dieses Argument ist wichtig, weil dadurch Sicherheit und Fortschritt unterstützt werden können. Auch der Text weist darauf hin, dass dieser Punkt eine wichtige Bedeutung hat. Ein Beispiel dafür ist die praktische Anwendung in der Medizin. Ich halte dieses Argument für überzeugend, weil es langfristig positive Folgen haben kann.

Zusammenfassend lässt sich sagen, dass ${topic} sowohl Vorteile als auch Nachteile haben. ${opinion} Denn dieses Thema betrifft nicht nur einzelne Menschen, sondern die gesamte Gesellschaft. Für die Zukunft wünsche ich mir, dass man verantwortungsvoll mit diesem Thema umgeht und gute Lösungen findet.`;
  addProgress(15);
});

$("#copyText").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("#output").value);
  alert("Text kopiert.");
});

$("#checkExam").addEventListener("click", () => {
  const text = $("#examText").value.trim();
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
  const tips = [];
  if(sentences < 4) tips.push("Schreibe ungefähr 4 Sätze.");
  if(!/vorliegenden Text|Text/i.test(text)) tips.push("Nenne den vorliegenden Text.");
  if(!/Vorteile|Nachteile|Risiken/i.test(text)) tips.push("Nenne Vorteile und Nachteile/Risiken.");
  if(!/ob|Frage|warum/i.test(text)) tips.push("Baue eine Fragestellung ein.");
  const box = $("#examFeedback");
  if(tips.length === 0){
    box.className = "feedback ok";
    box.textContent = "Sehr gut. Deine Einleitung enthält die wichtigsten Teile.";
    addProgress(15);
  } else {
    box.className = "feedback warn";
    box.innerHTML = "Verbessere noch:<br>• " + tips.join("<br>• ");
  }
});

const cards = [
  ["Was kommt in die Einleitung?", "Allgemein → Thema → Textinhalt → Gründe/Folgen/Lösungen"],
  ["Reihenfolge Gegenargument?", "Argument → Begründung → Bezug zum Text → Beleg"],
  ["Reihenfolge eigenes Argument?", "Argument → Begründung → Bezug zum Text → Beleg → Zustimmung"],
  ["Schluss-Reihenfolge?", "Zusammenfassung → eigene Meinung → Begründung → Wunsch"],
  ["Guter Überleitungssatz?", "Trotz dieser Nachteile sprechen viele Gründe für ..."]
];
let cardIndex = 0;
function renderCard(){
  $("#cardQuestion").textContent = cards[cardIndex][0];
  $("#cardAnswer").textContent = cards[cardIndex][1];
  $("#cardAnswer").hidden = true;
}
$("#flipCard").addEventListener("click", () => $("#cardAnswer").hidden = !$("#cardAnswer").hidden);
$("#nextCard").addEventListener("click", () => { cardIndex = (cardIndex + 1) % cards.length; renderCard(); addProgress(5); });
renderCard();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
