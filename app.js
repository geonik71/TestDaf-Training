const DEMO_EXERCISES = [
  {
    id: "demo-1", section: "type1-part1", label: "AUFGABENTYP 1 · TEIL I", title: "Ganztagsschulen", minWords: 200, maxWords: null, timeMinutes: null,
    prompt: "Auf einer Lernplattform diskutieren Sie mit Ihrem Dozenten und anderen Seminarteilnehmenden über das Thema Ganztagsschulen.\n\nSchreiben Sie einen kurzen Beitrag und erläutern Sie dabei, welche Vor- und Nachteile Ganztagsschulen für Schülerinnen und Schüler, Eltern sowie Lehrkräfte haben können.\n\nSchreiben Sie mindestens 200 Wörter."
  },
  {
    id: "demo-2", section: "type1-part2", label: "AUFGABENTYP 1 · TEIL II", title: "Ganztagsschulen: die beste Schulform?", minWords: 200, maxWords: null, timeMinutes: null,
    prompt: "Auf einer Lernplattform diskutieren Sie mit Ihrer Dozentin und anderen Seminarteilnehmenden darüber, ob Ganztagsschulen die beste Schulform sind.\n\nSchreiben Sie einen Beitrag. Erläutern Sie, welche Vor- und Nachteile Ganztagsschulen für Schülerinnen und Schüler, Eltern und Lehrkräfte haben können. Nehmen Sie begründet Stellung und berücksichtigen Sie dabei zwei Meinungen, die andere Seminarteilnehmende auf der Lernplattform geäußert haben.\n\nSchreiben Sie mindestens 200 Wörter.\n\nClara: „Ganztagsschulen bieten bessere Bildungschancen, weil Kinder mehr Zeit zum Lernen und für individuelle Förderung haben.“\n\nJonas: „Kinder brauchen nachmittags Freizeit und Zeit mit ihrer Familie. Die Schule sollte nicht den ganzen Tag bestimmen.“"
  },
  {
    id: "demo-3", section: "type2", label: "AUFGABENTYP 2 · TEXTWIEDERGABE", title: "Homeoffice und moderne Arbeitsformen", minWords: 100, maxWords: 150, timeMinutes: 30,
    prompt: "In Ihrem Seminar für Arbeits- und Organisationspsychologie schreiben Sie eine Hausarbeit. In einem Abschnitt wollen Sie sich mit folgender Frage befassen:\n\nWelche Gründe sprechen für die zunehmende Verbreitung des Homeoffice und welche Herausforderungen ergeben sich daraus für Unternehmen und Beschäftigte?\n\nFassen Sie zu dieser Frage Informationen aus einem Text und einem Kreisdiagramm zusammen. Benutzen Sie eigene Formulierungen. Das Abschreiben von Textpassagen ist nicht erlaubt. Schreiben Sie ca. 100–150 Wörter. Sie haben 30 Minuten Zeit.",
    sourceText: "Der Originaltext und das Kreisdiagramm aus dem PDF werden in der vollständigen, autorisierten Übungsbibliothek ergänzt. Für diese Demo können Sie die Schreiboberfläche, den Timer und die Bewertungsfunktionen testen."
  }
];
const RUBRIC = [
  "Ich habe alle Punkte der Aufgabenstellung bearbeitet.",
  "Mein Text ist klar gegliedert und logisch aufgebaut.",
  "Ich verwende passende Verknüpfungen und abwechslungsreiche Satzstrukturen.",
  "Wortschatz und Ausdruck passen zum Thema und zum akademischen Kontext.",
  "Ich habe Grammatik, Rechtschreibung und Zeichensetzung überprüft."
];
const $ = id => document.getElementById(id);
let filter = "all", selectedId = DEMO_EXERCISES[0].id, mode = "practice", timerSeconds = 0, timerInterval = null, timerRunning = false, promptOpen = true;
let state = JSON.parse(localStorage.getItem("testdaf-writing-state") || "{}");
state.answers ||= {}; state.completed ||= []; state.rubric ||= {};
const saveState = () => { localStorage.setItem("testdaf-writing-state", JSON.stringify(state)); updateStats(); };
const current = () => DEMO_EXERCISES.find(x => x.id === selectedId) || DEMO_EXERCISES[0];
const words = text => (text.trim().match(/\S+/g) || []).length;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function sectionName(s){return s==="type1-part1"?"AUFGABENTYP 1 · TEIL I":s==="type1-part2"?"AUFGABENTYP 1 · TEIL II":"AUFGABENTYP 2 · TEXTWIEDERGABE"}
function renderList(){const q=$("searchInput").value.toLowerCase();const list=DEMO_EXERCISES.filter(x=>(filter==="all"||x.section===filter)&&(`${x.title} ${x.label}`.toLowerCase().includes(q)));$("exerciseList").innerHTML=list.map(x=>`<button class="exercise-item ${x.id===selectedId?'active':''}" data-id="${x.id}"><span class="item-type">${x.label}</span><strong>${x.title}</strong></button>`).join("")||'<p class="muted">Keine passenden Übungen gefunden.</p>';document.querySelectorAll(".exercise-item").forEach(b=>b.addEventListener("click",()=>selectExercise(b.dataset.id)));}
function selectExercise(id){saveCurrentAnswer();stopTimer();selectedId=id;renderList();renderTask();}
function renderTask(){const x=current();$("taskTypeLabel").textContent=x.label;$("taskTitle").textContent=x.title;$("taskPrompt").textContent=x.prompt;$("wordGuidance").textContent=x.maxWords?`Ca. ${x.minWords}–${x.maxWords} Wörter`:`Mindestens ${x.minWords} Wörter`;$("answer").value=state.answers[x.id]||"";updateWordCount();$("modeLabel").textContent=mode==="exam"?"PRÜFUNGSMODUS":"ÜBUNGSMODUS";const src=$("sourceArea");if(x.sourceText){src.classList.remove("hidden");src.innerHTML=`<h4>MATERIALIEN</h4><p>${escapeHtml(x.sourceText)}</p>`}else{src.classList.add("hidden");src.innerHTML=""}timerSeconds=(x.timeMinutes||0)*60;updateTimer();$("timerButton").textContent=x.timeMinutes?"Start":"Ohne Zeitlimit";$("timerButton").disabled=!x.timeMinutes;renderRubric();}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function updateWordCount(){const n=words($("answer").value);$("wordCount").textContent=n;const x=current();$("wordCount").style.color=n>=x.minWords?"#23856b":"#172941";}
function saveCurrentAnswer(){state.answers[selectedId]=$("answer").value;saveState();$("saveStatus").textContent="Gespeichert · lokal";}
function updateStats(){const done=state.completed.length;const total=DEMO_EXERCISES.length;const totalWords=Object.values(state.answers).reduce((a,v)=>a+words(v||""),0);$("statCompleted").innerHTML=`${done} <em>/ ${total}</em>`;$("statWords").textContent=totalWords.toLocaleString("de-DE");$("allCount").textContent=total;$("completedText").textContent=`${done} erledigt` ;$("progressPercent").textContent=`${Math.round(done/total*100)}%`;$("progressFill").style.width=`${done/total*100}%`;}
function updateTimer(){const m=Math.floor(timerSeconds/60),s=timerSeconds%60;$("timerDisplay").textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
function stopTimer(){if(timerInterval)clearInterval(timerInterval);timerInterval=null;timerRunning=false;$("timerButton").textContent="Start";}
function toggleTimer(){const x=current();if(!x.timeMinutes)return;if(timerRunning){stopTimer();return}if(timerSeconds<=0)timerSeconds=x.timeMinutes*60;timerRunning=true;$("timerButton").textContent="Pause";timerInterval=setInterval(()=>{timerSeconds--;updateTimer();if(timerSeconds<=0){stopTimer();toast("Die Schreibzeit ist abgelaufen.");saveCurrentAnswer();}},1000);}
function renderRubric(){const checked=state.rubric[selectedId]||[];$("rubricItems").innerHTML=RUBRIC.map((t,i)=>`<label class="rubric-item"><input type="checkbox" data-rubric="${i}" ${checked.includes(i)?'checked':''}><span>${t}</span></label>`).join("");document.querySelectorAll("[data-rubric]").forEach(c=>c.addEventListener("change",()=>{const vals=[...document.querySelectorAll("[data-rubric]:checked")].map(e=>Number(e.dataset.rubric));state.rubric[selectedId]=vals;saveState();updateRubricScore();}));updateRubricScore();}
function updateRubricScore(){const n=(state.rubric[selectedId]||[]).length;$("rubricScore").textContent=`${n} / 5 erfüllt`;}
function aiPrompt(){const x=current(),answer=$("answer").value.trim();return `Du bist eine sorgfältige Deutschlehrkraft und unterstützt mich bei der Vorbereitung auf den digitalen TestDaF – Prüfungsteil Schreiben. Bitte bewerte meinen Text als Übung, nicht als offizielle TestDaF-Bewertung. Erfinde keine offiziellen Punktzahlen oder TDN-Werte.\n\nAUFGABENTYP: ${x.label}\nTHEMA: ${x.title}\nAUFGABENSTELLUNG:\n${x.prompt}\n\nMEIN TEXT (${words(answer)} Wörter):\n${answer||'[Noch kein Text eingegeben]'}\n\nBitte gib mir: (1) eine Einschätzung zur Erfüllung aller Aufgabenpunkte, (2) Feedback zu Inhalt und Argumentation, (3) Struktur und Kohärenz, (4) Wortschatz und Ausdruck, (5) Grammatik und Rechtschreibung, (6) eine Liste der wichtigsten konkreten Fehler mit Korrekturen und kurzen Erklärungen, (7) drei priorisierte Verbesserungsvorschläge. Belege Kritik mit Beispielen aus meinem Text. Schreibe am Ende eine kurze, verbesserte Beispielversion, ohne meine Aussageabsicht zu verändern. Wenn die Aufgabenstellung Materialien oder Gegenpositionen enthält, prüfe ausdrücklich, ob ich sie angemessen berücksichtigt habe.`}
$("searchInput").addEventListener("input",renderList);
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===b));renderList()}));
document.querySelectorAll(".mode-btn").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;document.querySelectorAll(".mode-btn").forEach(x=>x.classList.toggle("selected",x===b));$("modeLabel").textContent=mode==="exam"?"PRÜFUNGSMODUS":"ÜBUNGSMODUS";if(mode==="exam"&&current().timeMinutes){timerSeconds=current().timeMinutes*60;updateTimer();toast("Prüfungsmodus aktiviert · Timer zurückgesetzt")}}));
$("answer").addEventListener("input",()=>{updateWordCount();state.answers[selectedId]=$("answer").value;localStorage.setItem("testdaf-writing-state",JSON.stringify(state));$("saveStatus").textContent="Automatisch gespeichert";updateStats()});
$("timerButton").addEventListener("click",toggleTimer);
$("togglePrompt").addEventListener("click",()=>{promptOpen=!promptOpen;$("taskPrompt").classList.toggle("hidden",!promptOpen);$("sourceArea").classList.toggle("hidden",!promptOpen||!current().sourceText);$("togglePrompt").textContent=promptOpen?"Einklappen −":"Einblenden +"});
$("clearAnswer").addEventListener("click",()=>{if(confirm("Möchtest du deinen Text wirklich löschen?")){ $("answer").value="";updateWordCount();saveCurrentAnswer();}});
$("selfAssess").addEventListener("click",()=>{$("assessmentPanel").classList.remove("hidden");$("assessmentPanel").scrollIntoView({behavior:"smooth",block:"nearest"})});
$("closeAssessment").addEventListener("click",()=>$("assessmentPanel").classList.add("hidden"));
$("markComplete").addEventListener("click",()=>{if(!state.completed.includes(selectedId))state.completed.push(selectedId);saveState();toast("Übung als erledigt markiert.")});
$("aiEvaluate").addEventListener("click",()=>{const p=aiPrompt();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p).then(()=>toast("Evaluationsprompt kopiert. Füge ihn in ChatGPT ein.")).catch(()=>showPrompt(p))}else showPrompt(p)});
function showPrompt(p){const w=window.open("","_blank");if(w){w.document.write(`<title>KI-Evaluationsprompt</title><textarea style="width:98%;height:90vh;font:14px/1.5 sans-serif;padding:10px">${escapeHtml(p)}</textarea>`)}else alert(p)}
$("resetProgress").addEventListener("click",()=>{if(confirm("Alle lokal gespeicherten Antworten und Fortschritte auf diesem Gerät löschen?")){localStorage.removeItem("testdaf-writing-state");state={answers:{},completed:[],rubric:{}};renderTask();updateStats();toast("Lokaler Fortschritt zurückgesetzt.")}});
renderList();renderTask();updateStats();
