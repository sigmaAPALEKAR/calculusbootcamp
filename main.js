// Epic messy code Baby !!
// calculus boot camp simulator

/* ---------- art: inline svg, no symbols, just chalk drawings ---------- */
function svgURI(s){ return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); }

var MAIN_ART = svgURI(
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">' +
	'<defs>' +
		'<radialGradient id="g" cx="35%" cy="28%">' +
			'<stop offset="0%" stop-color="#3f5f56"/><stop offset="100%" stop-color="#11201c"/>' +
		'</radialGradient>' +
		'<filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.45"/></filter>' +
	'</defs>' +
	'<circle cx="128" cy="128" r="120" fill="url(#g)" stroke="#c8a97e" stroke-width="9" filter="url(#sh)"/>' +
	// chalk axes
	'<g stroke="#ffffff" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round">' +
		'<path d="M52 186 H 208"/>' +
		'<path d="M62 42 V 196"/>' +
	'</g>' +
	// the curve
	'<path d="M62 176 C 96 176, 104 74, 140 74 S 186 148, 212 60" fill="none" stroke="#8ff0c8" stroke-width="7" stroke-linecap="round"/>' +
	// tangent line touching the curve
	'<path d="M96 168 L 176 96" fill="none" stroke="#ffd98e" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>' +
	'<circle cx="136" cy="129" r="7" fill="#ffd98e"/>' +
	// chalk dust marks
	'<g fill="#ffffff" fill-opacity="0.18">' +
		'<circle cx="196" cy="196" r="4"/><circle cx="76" cy="60" r="3"/><circle cx="168" cy="212" r="3"/>' +
	'</g>' +
	'<text x="128" y="230" font-family="Roboto,Arial,sans-serif" font-size="24" font-weight="bold" fill="#f4efe2" text-anchor="middle" letter-spacing="2">BOOT CAMP</text>' +
'</svg>');

var UPLOAD_ART = svgURI(
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
	'<path d="M16 23V6"/><path d="M9 13l7-7 7 7"/><path d="M5 22v4h22v-4"/>' +
'</svg>');

/* tiled chalk graph paper, tinted per tier - no symbols, no text */
function bgPattern(ink){
	return svgURI(
	'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240">' +
		'<g stroke="' + ink + '" stroke-opacity="0.13" stroke-width="1" fill="none">' +
			'<path d="M0 40 H240 M0 80 H240 M0 120 H240 M0 160 H240 M0 200 H240"/>' +
			'<path d="M40 0 V240 M80 0 V240 M120 0 V240 M160 0 V240 M200 0 V240"/>' +
		'</g>' +
		'<path d="M0 200 C 40 200, 50 60, 90 60 S 150 180, 190 70 S 230 130, 240 110" ' +
			'fill="none" stroke="' + ink + '" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round"/>' +
	'</svg>');
}

var BG_TIERS = [
	['#1b3b32','#0d1f1a','#8fd6bd'], ['#20463a','#102621','#8fd6bd'],
	['#26503f','#132b23','#a6e0c9'], ['#2d5a44','#163026','#a6e0c9'],
	['#1f4257','#0f2130','#93c9e8'], ['#254f68','#122736','#93c9e8'],
	['#2b5c78','#152d3c','#a9d8f0'], ['#332f6b','#171640','#b7b2f0'],
	['#3d3480','#1c1849','#c3bcff'], ['#4a2f7a','#221545','#d3bcff'],
	['#5c2f76','#2a1442','#e5bcf5'], ['#6f2d6a','#33143c','#f5bce9'],
	['#7d2b57','#3a1330','#ffbcd4'], ['#8a2f43','#401527','#ffc0bc'],
	['#953a2f','#45191a','#ffcfae'], ['#9c4f26','#472213','#ffdca4'],
	['#a1691f','#4a2d0f','#ffe89a'], ['#8d7a16','#403709','#f3f19a'],
	['#5f7f18','#2b390a','#d8f39a'], ['#2f7f3a','#0f3917','#a6f3b6'],
	['#177f6c','#073932','#9af3e2'], ['#0a0a0a','#000000','#ffffff']
];

/* ---------- producers ---------- */
var PRODUCERS = [
	{k:'studyBuddy',  btn:'Study Buddy',                list:'Study Buddies',               rate:0.1,        cost:15,               color:'#EB9532'},
	{k:'chainRule',   btn:'Chain Rule',                 list:'Chain Rules',                 rate:1,          cost:50,               color:'#F39C12'},
	{k:'uSub',        btn:'u-Substitution',             list:'u-Substitutions',             rate:8,          cost:1000,             color:'#87D37C'},
	{k:'relRates',    btn:'Related Rates Lab',          list:'Related Rates Labs',          rate:47,         cost:13000,            color:'#26A65B'},
	{k:'byParts',     btn:'Integration by Parts',       list:'Integrations by Parts',       rate:260,        cost:150000,           color:'#03C9A9'},
	{k:'lhopital',    btn:"L'Hopital's Clinic",         list:"L'Hopital's Clinics",         rate:1400,       cost:1400000,          color:'#5C97BF'},
	{k:'taylor',      btn:'Taylor Series Empire',       list:'Taylor Series Empires',       rate:7800,       cost:20000000,         color:'#1F3A93'},
	{k:'physicsC',    btn:'AP Physics C Lecture Hall',  list:'AP Physics C Lecture Halls',  rate:44000,      cost:330000000,        color:'#9B59B6'},
	{k:'gauss',       btn:"Gauss's Law Flux Reign",     list:"Gauss's Law Flux Reigns",     rate:260000,     cost:1500000000,       color:'#F62459'},
	{k:'maxwell',     btn:'Maxwell Equation Guy',       list:'Maxwell Equation Guys',       rate:1600000,    cost:75000000000,      color:'#F22613'},
	{k:'limitTravel', btn:'Time Travelling Limits',     list:'Time Travelling Limits',      rate:10000000,   cost:1000000000000,    color:'#96281B'},
	{k:'fieldDom',    btn:'Universal Field Domination', list:'Universal Field Dominations', rate:65000000,   cost:40000000000000,   color:'#72231a'},
	{k:'calcGod',     btn:'Calculus God',               list:'Calculus Gods',               rate:430000000,  cost:170000000000000,  color:'#2d0e0b'},
	{k:'riemann',     btn:'Riemann Afterlife',          list:'Riemann Afterlives',          rate:2900000000, cost:2000000000000000, color:'#4b0d0d', glow:true}
];

/* ---------- upgrades ---------- */
var UPGRADES = [
	{k:'sharperChalk', name:'Sharper Chalk',    list:'Sharper Chalks',     desc:'chain rule problems/sec x <span id="chainMultAmt">2</span>', cost:100,    scale:5, color:'#EB9532'},
	{k:'powerPencil',  name:'Powerful Pencil',  list:'Powerful Pencils',   desc:'click bonus + 15',     cost:300,    scale:2, color:'#F5AB35'},
	{k:'bigBoyPencil', name:'Big Boy Pencil',   list:'Big Boy Pencils',    desc:'click bonus + 50',     cost:5000,   scale:2, color:'#87D37C'},
	{k:'calcMastery',  name:'Calculus Mastery', list:'Calculus Masteries', desc:'all except click x 2', cost:100000, scale:5, color:'#26A65B'},
	{k:'nuclearNote',  name:'Nuclear Notation', list:'Nuclear Notations',  desc:'click bonus x 2',      cost:500000, scale:2, color:'#03C9A9'}
];

/* ---------- state ---------- */
var score = 0, maxScore = 0;
var owned = {}, upg = {};
var i;
for (i = 0; i < PRODUCERS.length; i++) owned[PRODUCERS[i].k] = 0;
for (i = 0; i < UPGRADES.length; i++) upg[UPGRADES[i].k] = 0;

var clickDamage = 1;
var totalDamage = 0;
var level = 0, xp = 0, levelAmount = 20, levelMultiplier = 1;
var prestigeGain = 0;
var h = 0, m = 0, s = 0;
var pressed = false, deleted = false;
var bgNum = 0, ranInvert = false;
var customArt = null;

/* choice-path modifiers */
var choiceRateMult = 1;
var choiceClickBonus = 0;
var choiceXpMult = 1;
var choicesTaken = [];
var choiceIndex = 0;
var choiceOpen = false;
var currentChoice = null;

function el(id){ return document.getElementById(id); }

/* ---------- audio, generated in the browser so there are no asset files ---------- */
var audioMuted = false, musicMuted = true, actx = null, musicTimer = null, musicStep = 0;
var MUSIC_NOTES = [392,440,494,523,494,440,392,330,349,392,440,392,349,330,294,330];

function ac(){
	if (!actx){
		try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; }
	}
	return actx;
}
function beep(freq, dur, type, vol){
	if (audioMuted) return;
	var c = ac(); if (!c) return;
	var o = c.createOscillator(), g = c.createGain();
	o.type = type || 'square';
	o.frequency.value = freq;
	g.gain.setValueAtTime(vol || 0.06, c.currentTime);
	g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
	o.connect(g); g.connect(c.destination);
	o.start(); o.stop(c.currentTime + dur);
}
function clickSound(){ beep(420 + Math.random() * 60, 0.06, 'square', 0.05); }
function buySound(){ beep(660, 0.08, 'triangle', 0.08); setTimeout(function(){ beep(990, 0.1, 'triangle', 0.07); }, 70); }
function cantBuySound(){ beep(150, 0.12, 'sawtooth', 0.05); }
function menuSound(){ beep(520, 0.07, 'sine', 0.07); }

function toggleAudio(){
	audioMuted = !audioMuted;
	if (audioMuted) stopDrone();
	toast(audioMuted ? 'audio off' : 'audio on');
}
function musicTick(){
	if (musicMuted) return;
	var c = ac(); if (!c) return;
	var f = MUSIC_NOTES[musicStep % MUSIC_NOTES.length];
	var o = c.createOscillator(), g = c.createGain();
	o.type = 'triangle';
	o.frequency.value = f;
	g.gain.setValueAtTime(0.035, c.currentTime);
	g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.35);
	o.connect(g); g.connect(c.destination);
	o.start(); o.stop(c.currentTime + 0.35);
	if (musicStep % 4 === 0 && !audioMuted) beep(f / 2, 0.3, 'sine', 0.03);
	musicStep++;
}
function toggleMusic(){
	musicMuted = !musicMuted;
	if (!musicMuted){
		ac();
		if (!musicTimer) musicTimer = setInterval(musicTick, 260);
		toast('music on');
	} else {
		toast('music off');
	}
}

/* the low drone that plays while you hover the other option */
var droneNodes = null;
function startDrone(){
	if (audioMuted || droneNodes) return;
	var c = ac(); if (!c) return;
	var o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
	o.type = 'sawtooth'; o.frequency.value = 44;
	o2.type = 'sine'; o2.frequency.value = 67;
	g.gain.setValueAtTime(0.0001, c.currentTime);
	g.gain.exponentialRampToValueAtTime(0.11, c.currentTime + 0.45);
	o.connect(g); o2.connect(g); g.connect(c.destination);
	o.start(); o2.start();
	droneNodes = { o: o, o2: o2, g: g, c: c };
}
function stopDrone(){
	if (!droneNodes) return;
	var d = droneNodes;
	droneNodes = null;
	try {
		d.g.gain.cancelScheduledValues(d.c.currentTime);
		d.g.gain.setValueAtTime(d.g.gain.value || 0.0001, d.c.currentTime);
		d.g.gain.exponentialRampToValueAtTime(0.0001, d.c.currentTime + 0.25);
		d.o.stop(d.c.currentTime + 0.3);
		d.o2.stop(d.c.currentTime + 0.3);
	} catch (e) {}
}

/* ---------- helpers ---------- */
function round(num){ return Math.round(num * 100) / 100; }

function kFormatter(num){
	if (num < 1000) return round(num);
	if (num < 1000000) return round(num / 1000) + 'k';
	if (num < 1000000000) return round(num / 1000000) + 'm';
	if (num < 1000000000000) return round(num / 1000000000) + 'b';
	if (num < 1000000000000000) return round(num / 1000000000000) + 't';
	if (num < 1e18) return round(num / 1e15) + ' quadrillion';
	if (num < 1e21) return round(num / 1e18) + ' quintillion';
	return round(num / 1e21) + ' sextillion';
}
function checkTime(t){ return t < 10 ? '0' + t : t; }

var toastTimer = null;
function toast(msg){
	var t = el('toast');
	t.innerHTML = msg;
	t.style.opacity = 1;
	clearTimeout(toastTimer);
	toastTimer = setTimeout(function(){ t.style.opacity = 0; }, 2200);
}

function producerCost(p){ return Math.floor(p.cost * Math.pow(1.1, owned[p.k])); }
function upgradeCost(u){ return Math.floor(u.cost * Math.pow(u.scale, upg[u.k])); }

/* ---------- build the dom from the tables above ---------- */
(function buildDom(){
	el('middleIcon').src = MAIN_ART;
	el('uploadIcon').src = UPLOAD_ART;

	var midHtml = '', listHtml = '', p, g;
	for (var a = 0; a < PRODUCERS.length; a++){
		p = PRODUCERS[a];
		midHtml += '<button onclick="buy(\'' + p.k + '\')"' + (p.glow ? ' id="redglow"' : '') +
			' class="prodBtn prod_' + p.k + '" style="display:none;background-color:' + p.color + '">' +
			'<b>' + p.btn + '</b><br>(+<span id="rate_' + p.k + '">0</span> per sec)<br>- <span id="cost_' + p.k + '">0</span> problems</button>';
		listHtml += '<div class="row_' + p.k + '" style="display:none">' + p.list +
			': <span id="own_' + p.k + '">0</span> - <span id="tot_' + p.k + '">0</span> per sec</div>';
	}
	el('middle').innerHTML = midHtml;
	el('ownedList').innerHTML = listHtml;

	var upHtml = '';
	for (var b = 0; b < UPGRADES.length; b++){
		g = UPGRADES[b];
		upHtml += '<button onclick="buyUpgrade(\'' + g.k + '\')" class="upgBtn upg_' + g.k +
			'" style="display:none;background-color:' + g.color + '">' +
			'<b>' + g.name + '</b><br>' + g.desc + '<br>- <span id="ucost_' + g.k + '">0</span> problems</button>';
	}
	el('upgradeList').innerHTML = upHtml;
})();

/* ---------- clicking ---------- */
function clickOnButton(){
	if (pressed) return;
	pressed = true;
	clickSound();
	score = round(score + clickDamage);
	xp += Math.max(1, Math.round(choiceXpMult));
	if (score > maxScore) maxScore = score;
	UpdateLevel();
	UpdateAll();
	CheckBackground();
	FloatText('+ ' + kFormatter(round(clickDamage)));
}
function FloatText(txt){
	var a = el('amountAdded');
	a.innerHTML = txt;
	a.style.animation = 'none';
	void a.offsetWidth;
	a.style.animation = 'fadeOut 0.6s';
}
function clickAnimation(){
	var n = el('middleIcon');
	n.style.animation = 'none'; void n.offsetWidth;
	n.style.animation = 'growStart 0.1s forwards';
}
function releaseAnimation(){
	var n = el('middleIcon');
	n.style.animation = 'none'; void n.offsetWidth;
	n.style.animation = 'grow 0.1s forwards';
}

(function wireClicks(){
	var icon = el('middleIcon');
	icon.onmousedown = function(){
		if (!musicMuted && !musicTimer) musicTimer = setInterval(musicTick, 260);
		clickAnimation();
		clickOnButton();
	};
	icon.onmouseup = function(){ releaseAnimation(); pressed = false; };
	icon.onmouseleave = function(){ releaseAnimation(); pressed = false; };

	document.body.onkeydown = function(e){
		// escape always backs out of whatever is open, and always kills the dread
		if (e.keyCode === 27){
			if (modalOpen){ var c = modalOnCancel; CloseModal(); if (c) c(); }
			else if (wyrOpen) WyrLeave();
			else CloseAllPanels();
			WyrDreadOff();
			return;
		}
		var tag = e.target && e.target.tagName;
		if (tag === 'INPUT' || tag === 'TEXTAREA') return;
		if (e.keyCode === 32 && !choiceOpen && !wyrOpen && !modalOpen){
			e.preventDefault();
			clickAnimation();
			clickOnButton();
		}
	};
	document.body.onkeyup = function(e){
		if (e.keyCode === 32){ releaseAnimation(); pressed = false; }
	};
})();

/* ---------- buying ---------- */
function findProducer(k){
	for (var a = 0; a < PRODUCERS.length; a++) if (PRODUCERS[a].k === k) return PRODUCERS[a];
	return null;
}
function findUpgrade(k){
	for (var a = 0; a < UPGRADES.length; a++) if (UPGRADES[a].k === k) return UPGRADES[a];
	return null;
}
function buy(k){
	var p = findProducer(k);
	if (!p) return;
	var c = producerCost(p);
	if (score >= c){
		score = round(score - c);
		owned[p.k]++;
		buySound();
		UpdateAll();
	} else {
		cantBuySound();
	}
}
function buyUpgrade(k){
	var g = findUpgrade(k);
	if (!g) return;
	var c = upgradeCost(g);
	if (score >= c){
		score = round(score - c);
		upg[g.k]++;
		buySound();
		UpdateAll();
	} else {
		cantBuySound();
	}
}

/* ---------- maths ---------- */
function producerRate(p){
	var r = p.rate;
	if (p.k === 'chainRule') r = r * Math.pow(2, upg.sharperChalk);
	r = r * Math.pow(2, upg.calcMastery);
	return r;
}
function UpdateDamage(){
	var sum = 0;
	for (var a = 0; a < PRODUCERS.length; a++) sum += producerRate(PRODUCERS[a]) * owned[PRODUCERS[a].k];
	totalDamage = round((prestigeGain + levelMultiplier) * sum * choiceRateMult);

	var cd = 1 + upg.powerPencil * 15 + upg.bigBoyPencil * 50 + choiceClickBonus;
	clickDamage = round(cd * Math.pow(2, upg.nuclearNote) * Math.pow(2, upg.calcMastery));
}

/* ---------- ui refresh ---------- */
function UpdateAll(){
	levelMultiplier = 1 + level * 0.05;
	UpdateDamage();

	el('score').innerHTML = kFormatter(round(score));
	el('scoreGamble').innerHTML = round(score);
	el('damageAdded').innerHTML = '+ ' + kFormatter(totalDamage) + '/sec';
	el('totalDamage').innerHTML = kFormatter(totalDamage);
	el('clickDamage').innerHTML = kFormatter(clickDamage);
	document.title = kFormatter(round(score)) + ' problems solved';

	var anyProd = false, anyUpg = false, a, b, p, g, cost, btns, rows;

	for (a = 0; a < PRODUCERS.length; a++){
		p = PRODUCERS[a];
		cost = producerCost(p);
		el('cost_' + p.k).innerHTML = kFormatter(cost);
		el('rate_' + p.k).innerHTML = kFormatter(round((prestigeGain + levelMultiplier) * producerRate(p) * choiceRateMult));
		el('own_' + p.k).innerHTML = owned[p.k];
		el('tot_' + p.k).innerHTML = kFormatter(round(owned[p.k] * (prestigeGain + levelMultiplier) * producerRate(p) * choiceRateMult));

		btns = document.getElementsByClassName('prod_' + p.k);
		rows = document.getElementsByClassName('row_' + p.k);

		if (maxScore >= p.cost * 0.4 || owned[p.k] > 0){
			anyProd = true;
			for (b = 0; b < btns.length; b++){
				btns[b].style.display = 'inline-block';
				btns[b].className = 'prodBtn prod_' + p.k + (score < cost ? ' cantAfford' : '');
			}
			if (owned[p.k] > 0) for (b = 0; b < rows.length; b++) rows[b].style.display = 'block';
		}
	}

	for (a = 0; a < UPGRADES.length; a++){
		g = UPGRADES[a];
		cost = upgradeCost(g);
		el('ucost_' + g.k).innerHTML = kFormatter(cost);
		btns = document.getElementsByClassName('upg_' + g.k);
		if (maxScore >= g.cost * 0.4 || upg[g.k] > 0){
			anyUpg = true;
			for (b = 0; b < btns.length; b++){
				btns[b].style.display = 'inline-block';
				btns[b].className = 'upgBtn upg_' + g.k + (score < cost ? ' cantAfford' : '');
			}
		}
	}

	var cma = el('chainMultAmt');
	if (cma) cma.innerHTML = Math.pow(2, upg.sharperChalk + 1);

	el('thingsHeader').style.display = anyProd ? 'block' : 'none';
	el('upgradesHeader').style.display = anyUpg ? 'block' : 'none';
	el('damage').style.display = anyProd ? 'inline' : 'none';
	el('clickBonusText').style.display = anyProd ? 'inline' : 'none';
	el('line2').style.display = anyUpg ? 'block' : 'none';

	if (maxScore >= 100) el('gamblingButton').style.display = 'inline-block';
	if (maxScore >= 1000000 || prestigeGain > 0) el('prestigeButton').style.display = 'inline-block';

	el('prestigeLevel').innerHTML = level;
	el('prestigeDamage').innerHTML = kFormatter(totalDamage);
	el('prestigeGain').innerHTML = round(prestigeCalc());

	if (prestigeGain > 0){
		el('prestigeGainDiv').style.display = 'block';
		el('prestigeGainText').innerHTML = round(prestigeGain);
	} else {
		el('prestigeGainDiv').style.display = 'none';
	}
}

function UpdateLevel(){
	var bar = el('bar');
	var totalWidth = 30;
	levelAmount = 20 + level * 2;
	var barAmount = (totalWidth / levelAmount) * xp;
	bar.style.width = barAmount + '%';

	if (barAmount >= totalWidth){
		bar.style.width = '0px';
		level++;
		xp = 0;
		levelMultiplier = 1 + level * 0.05;
		CheckChoices();
	}
	el('xp').innerHTML = xp;
	el('xptonextlevelnumber').innerHTML = levelAmount - xp;
	el('levelnumber').innerHTML = level;
	el('multipliernumber').innerHTML = round(levelMultiplier) + 'x';
}

function CheckBackground(){
	var n = 1;
	if (maxScore >= 1) n = Math.min(22, Math.floor(Math.log(maxScore) / Math.LN10) + 1);
	if (n === bgNum) return;
	bgNum = n;
	var t = BG_TIERS[bgNum - 1];
	document.body.style.backgroundImage = "url('" + bgPattern(t[2]) + "'), linear-gradient(160deg," + t[0] + "," + t[1] + ")";
	if (bgNum >= 22 && !ranInvert){
		ranInvert = true;
		document.body.style.transition = '0.3s';
		document.body.style.filter = 'invert(1) brightness(3)';
		setTimeout(function(){
			document.body.style.transition = '1s';
			document.body.style.filter = 'invert(0) brightness(1)';
		}, 1000);
	}
}

/* ---------- slide out panels ---------- */
var gamblingOpen = false, prestigeOpen = false, menuOpen = false;

function CloseAllPanels(){
	if (gamblingOpen) ShowGambling();
	if (prestigeOpen) ShowPrestige();
}
function SyncBackdrop(){
	el('panelBackdrop').style.display = (gamblingOpen || prestigeOpen) ? 'block' : 'none';
}
function ShowGambling(){
	menuSound();
	if (prestigeOpen) ShowPrestige();
	var g = el('gambling');
	gamblingOpen = !gamblingOpen;
	if (gamblingOpen){
		g.style.height = '72vh';
		g.style.width = '19vw';
		g.style.padding = '16px 20px';
		setTimeout(function(){ if (gamblingOpen) g.style.overflowY = 'auto'; }, 400);
	} else {
		g.style.height = '0px';
		g.style.width = '0px';
		g.style.padding = '0px';
		g.style.overflow = 'hidden';
	}
	SyncBackdrop();
}
function ShowPrestige(){
	menuSound();
	if (gamblingOpen) ShowGambling();
	var p = el('prestige');
	prestigeOpen = !prestigeOpen;
	if (prestigeOpen){
		p.style.height = 'auto';
		p.style.width = '24vw';
		p.style.padding = '16px 20px';
		p.style.whiteSpace = 'normal';
		setTimeout(function(){ if (prestigeOpen) p.style.overflowY = 'auto'; }, 400);
	} else {
		p.style.height = '0px';
		p.style.width = '0px';
		p.style.padding = '0px';
		p.style.overflow = 'hidden';
	}
	SyncBackdrop();
}
function showMenu(){
	menuSound();
	menuOpen = !menuOpen;
	el('menu').style.opacity = menuOpen ? 1 : 0;
}

/* ---------- in page dialogs ----------
   this browser throws on prompt() and silently returns false from confirm(),
   so every dialog in the game is built out of real dom instead. */
var modalOpen = false;
var modalOnCancel = null;

function CloseModal(){
	modalOpen = false;
	modalOnCancel = null;
	var mb = el('modalBox');
	mb.className = '';
	el('modal').style.display = 'none';
}

/* actions: [{label, color, fn}] - fn runs after the modal closes */
function OpenModal(title, bodyHtml, actions, tone, onCancel){
	modalOpen = true;
	modalOnCancel = onCancel || null;
	el('modalTitle').innerHTML = title;
	el('modalBody').innerHTML = bodyHtml || '';
	el('modalBox').className = tone ? ('modal' + tone) : '';

	var wrap = el('modalActions');
	wrap.innerHTML = '';
	for (var a = 0; a < actions.length; a++){
		(function(act){
			var b = document.createElement('button');
			b.innerHTML = act.label;
			if (act.color) b.style.backgroundColor = act.color;
			b.onclick = function(){
				CloseModal();
				if (act.fn) act.fn();
			};
			wrap.appendChild(b);
		})(actions[a]);
	}
	el('modal').style.display = 'block';
}

function ShowResult(title, bodyHtml, good, after){
	menuSound();
	OpenModal(title, bodyHtml, [{ label:'ok', color: good ? '#26A65B' : '#7f8c8d', fn: after }], good ? 'Good' : 'Bad');
}

/* the stake picker that replaces prompt() */
function AskStake(title, blurb, confirmLabel, confirmColor, onOk){
	if (score < 1){ toast('you have no problems to stake yet'); return; }

	var body = blurb +
		'<input id="stakeInput" type="number" min="1" step="1" value="' + Math.floor(score) + '">' +
		'<div class="stakeQuick">' +
			'<button onclick="SetStake(0.1)">10%</button>' +
			'<button onclick="SetStake(0.25)">25%</button>' +
			'<button onclick="SetStake(0.5)">half</button>' +
			'<button onclick="SetStake(1)">all in</button>' +
		'</div>' +
		'<div style="font-size:0.8vw;opacity:0.7;margin-top:0.5vw">you have ' + kFormatter(round(score)) + ' problems</div>';

	OpenModal(title, body, [
		{ label:'cancel', color:'#7f8c8d' },
		{ label: confirmLabel, color: confirmColor, fn: function(){
			var raw = window.__stakeValue;
			var x = Math.floor(Number(raw));
			if (!(x >= 1)){ toast('enter a whole number of at least 1'); return; }
			if (x > score){ toast('you do not have that many problems'); return; }
			onOk(x);
		}}
	]);

	var input = el('stakeInput');
	window.__stakeValue = Math.floor(score);
	input.oninput = function(){ window.__stakeValue = input.value; };
	setTimeout(function(){ try { input.focus(); input.select(); } catch(e){} }, 30);
}

function SetStake(frac){
	var input = el('stakeInput');
	if (!input) return;
	var v = Math.max(1, Math.floor(score * frac));
	input.value = v;
	window.__stakeValue = v;
}

function AfterBet(){
	if (score > maxScore) maxScore = score;
	UpdateAll();
	CheckBackground();
}

/* ---------- gambling ---------- */
var GAMBLE_TIERS = [
	null,
	{range:4,   mult:3,  pct:'25%'},
	{range:8,   mult:6,  pct:'12%'},
	{range:17,  mult:12, pct:'6%'},
	{range:33,  mult:24, pct:'3%'},
	{range:100, mult:50, pct:'1%'}
];

function Gamble(tier){
	var conf = GAMBLE_TIERS[tier];
	AskStake(
		'gamble for ' + conf.mult + 'x',
		'a ' + conf.pct + ' chance to multiply your stake by ' + conf.mult + '. how much are you putting in?',
		'gamble', '#D35400',
		function(x){
			score = round(score - x);
			UpdateAll();

			var randomNumber = Math.floor(Math.random() * conf.range) + 1;
			if (randomNumber === 2){
				score = round(score + x * conf.mult);
				AfterBet();
				ShowResult('you win',
					'the number came up ' + randomNumber + ' and you needed a 2.<br><b>+' + kFormatter(x * conf.mult) + ' problems.</b>', true);
			} else {
				AfterBet();
				ShowResult('bad luck',
					'the number came up ' + randomNumber + ' and you needed a 2.<br><b>' + kFormatter(x) + ' problems lost.</b>', false);
			}
		}
	);
}

/* sin beats cos, cos beats tan, tan beats sin */
var TRIG_BEATS = { sin:'cos', cos:'tan', tan:'sin' };

function TrigShowdown(pick){
	AskStake(
		'trig showdown: you pick ' + pick,
		'sin beats cos, cos beats tan, tan beats sin. win and your stake comes back at 2.5x. a tie refunds you.',
		'throw ' + pick, '#2c3e50',
		function(x){
			score = round(score - x);
			UpdateAll();

			var picks = ['sin','cos','tan'];
			var botPick = picks[Math.floor(Math.random() * 3)];
			var line = 'the enemy student threw <b>' + botPick + '</b> and you threw <b>' + pick + '</b>.<br>';

			if (botPick === pick){
				score = round(score + x);
				AfterBet();
				ShowResult('tie', line + 'your ' + kFormatter(x) + ' problems come back untouched.', true);
			} else if (TRIG_BEATS[pick] === botPick){
				score = round(score + x * 2.5);
				AfterBet();
				ShowResult('you win', line + '<b>+' + kFormatter(x * 2.5) + ' problems.</b>', true);
			} else {
				AfterBet();
				ShowResult('you lose', line + '<b>' + kFormatter(x) + ' problems lost.</b>', false);
			}
		}
	);
}

/* AP Physics C free response - answer correctly for 8x */
var FRQS = [
	{q:'A point charge sits at the centre of a sphere. By Gauss\'s law the flux through that sphere depends on:', a:['only the charge enclosed', 'only the radius of the sphere', 'the charge times the radius', 'nothing, it is always zero'], c:0},
	{q:'The electric field inside an ideal conductor in electrostatic equilibrium is:', a:['zero', 'surface charge over epsilon nought', 'k Q over r squared', 'undefined'], c:0},
	{q:'Taking the derivative of electric potential with respect to position gives you:', a:['the negative of the electric field', 'the positive electric field', 'the flux', 'the charge density'], c:0},
	{q:'Capacitors wired in parallel combine by:', a:['adding the capacitances', 'adding the reciprocals', 'multiplying them', 'subtracting them'], c:0},
	{q:'The time constant of a resistor capacitor circuit equals:', a:['resistance times capacitance', 'resistance over capacitance', 'capacitance over resistance', 'one over the product'], c:0},
	{q:'Current is best defined as:', a:['the rate of change of charge with time', 'charge times time', 'the rate of change of voltage', 'the rate of change of resistance'], c:0},
	{q:'For a long solenoid, the interior magnetic field depends on:', a:['turns per length times the current', 'the current over the distance', 'the current times turns squared', 'the current divided by the turns'], c:0},
	{q:'Faraday\'s law says the induced voltage equals:', a:['the negative rate of change of magnetic flux', 'the positive rate of change of electric flux', 'the field times the area', 'the current times resistance'], c:0},
	{q:'The energy stored in a capacitor is:', a:['one half times capacitance times voltage squared', 'capacitance times voltage', 'one half capacitance over voltage', 'capacitance squared times voltage'], c:0},
	{q:'Two resistors in series carry:', a:['the same current through each', 'the same voltage across each', 'no current at all', 'twice the current of one alone'], c:0}
];

function PhysicsC(){
	AskStake(
		'AP Physics C free response',
		'one question, four choices. answer it correctly and your stake comes back at 8x.',
		'sit the FRQ', '#1F3A93',
		function(x){
			var f = FRQS[Math.floor(Math.random() * FRQS.length)];
			var order = [0,1,2,3], r, t, a;
			for (a = order.length - 1; a > 0; a--){
				r = Math.floor(Math.random() * (a + 1));
				t = order[a]; order[a] = order[r]; order[r] = t;
			}

			var body = '<div style="margin-bottom:0.4vw">' + f.q + '</div>' +
				'<div style="font-size:0.8vw;opacity:0.7">' + kFormatter(x) + ' problems staked for ' + kFormatter(x * 8) + '</div>';

			var actions = [];
			for (a = 0; a < order.length; a++){
				(function(optIndex){
					actions.push({
						label: f.a[optIndex],
						color: '#5C97BF',
						fn: function(){ ResolveFRQ(x, f, optIndex); }
					});
				})(order[a]);
			}
			actions.push({ label:'walk out', color:'#7f8c8d' });

			OpenModal('AP Physics C free response', body, actions);
			var btns = el('modalActions').getElementsByTagName('button');
			for (a = 0; a < btns.length; a++){
				if (a < 4){ btns[a].className = 'frqOpt'; btns[a].style.minWidth = '100%'; }
			}
		}
	);
}

function ResolveFRQ(x, f, picked){
	score = round(score - x);
	if (picked === f.c){
		score = round(score + x * 8);
		xp += 3;
		UpdateLevel();
		AfterBet();
		ShowResult('correct',
			'"' + f.a[f.c] + '" was the answer. the college board smiles upon you.<br><b>+' + kFormatter(x * 8) + ' problems.</b>', true);
	} else {
		AfterBet();
		ShowResult('incorrect',
			'you answered "' + f.a[picked] + '".<br>the answer was <b>"' + f.a[f.c] + '"</b>.<br><b>' + kFormatter(x) + ' problems lost.</b>', false);
	}
}

/* ---------- would you rather ---------- */
var wyrOpen = false, wyrStake = 0;

function WouldYouRather(){
	AskStake(
		'would you rather',
		'you are about to walk into seventh period. whichever door you pick, it is a straight 50/50 to walk out with double your stake.',
		'open the door', '#7b1010',
		function(x){
			wyrStake = x;
			wyrOpen = true;
			el('wyrStakeText').innerHTML = kFormatter(x);
			el('wyrOverlay').style.display = 'flex';
			if (gamblingOpen) ShowGambling();
		}
	);
}

function WyrDreadOn(){
	document.body.classList.add('dread');
	startDrone();
}
function WyrDreadOff(){
	document.body.classList.remove('dread');
	stopDrone();
}
function WyrClose(){
	wyrOpen = false;
	WyrDreadOff();
	el('wyrOverlay').style.display = 'none';
}
function WyrLeave(){
	WyrClose();
	wyrStake = 0;
	toast('you turn around. nothing is staked, nothing is lost.');
}

function WyrPick(which){
	var x = wyrStake;
	wyrStake = 0;
	WyrClose();
	if (!x) return;

	score = round(score - x);
	var won = Math.random() < 0.5;
	var title, body;

	if (which === 'camp'){
		title = 'it is calculus boot camp';
		body = won
			? 'the whiteboard is already full, the coffee is bad, and you get through twice the work you expected.<br><b>+' + kFormatter(x * 2) + ' problems.</b>'
			: 'the projector bulb dies in the first ten minutes and the substitute does not know the material.<br><b>' + kFormatter(x) + ' problems lost.</b>';
	} else {
		title = 'you took the other option';
		body = won
			? 'you do not remember the class. you remember walking out. your notebook is full of work in your own handwriting that you have no memory of doing, and all of it is correct.<br><b>+' + kFormatter(x * 2) + ' problems.</b>'
			: 'you sit down. the door closes. when you look up, the clock reads the same time it did when you came in, and your notebook is empty.<br><b>' + kFormatter(x) + ' problems lost.</b>';
	}

	if (won) score = round(score + x * 2);
	AfterBet();
	ShowResult(title, body, won);
}

(function wireWyr(){
	var other = el('wyrOther');
	other.addEventListener('mouseenter', WyrDreadOn);
	other.addEventListener('mouseleave', WyrDreadOff);
	el('wyrSafe').addEventListener('mouseenter', WyrDreadOff);
})();

/* ---------- graduating (prestige) ---------- */
function prestigeCalc(){
	var sum = level * 10000;
	for (var a = 0; a < PRODUCERS.length; a++) sum += owned[PRODUCERS[a].k] * PRODUCERS[a].rate;
	return round(sum / 10000000);
}

function Prestige(){
	var tempGain = prestigeCalc();
	if (tempGain < 0.01){ toast('not enough progress to graduate yet'); return; }
	OpenModal('graduate?',
		'this wipes every problem, producer, upgrade and level you have.<br>in exchange you keep a permanent <b>' + tempGain + 'x</b> bonus to problems per second.',
		[
			{ label:'not yet', color:'#7f8c8d' },
			{ label:'graduate', color:'#2C3E50', fn: function(){ DoPrestige(tempGain); } }
		]);
}

function DoPrestige(tempGain){
	prestigeGain = round(prestigeGain + tempGain);
	score = 0; maxScore = 0; level = 0; xp = 0;
	for (var a = 0; a < PRODUCERS.length; a++) owned[PRODUCERS[a].k] = 0;
	for (var b = 0; b < UPGRADES.length; b++) upg[UPGRADES[b].k] = 0;
	choiceRateMult = 1; choiceClickBonus = 0; choiceXpMult = 1;
	choicesTaken = []; choiceIndex = 0;
	el('pathDiv').style.display = 'none';
	if (prestigeOpen) ShowPrestige();

	Save();
	toast('you graduated. permanent bonus is now ' + round(prestigeGain) + 'x');
	CheckBackground();
	UpdateLevel();
	UpdateAll();
}

/* ---------- choices (these start at level 3, you begin the game playing) ---------- */
var CHOICES = [
	{
		lvl: 3,
		title: 'first period elective',
		text: 'boot camp lets you bolt one extra course onto your schedule. the AP Physics C room smells like burnt capacitors.',
		opts: [
			{label:'take AP Physics C', sub:'+40 problems per click - electricity and magnetism runs on calculus', tag:'AP Physics C', fx:function(){ choiceClickBonus += 40; }},
			{label:'take a free period', sub:'x1.8 problems per sec - rested brains work faster', tag:'free period', fx:function(){ choiceRateMult *= 1.8; }},
			{label:'take AP Statistics', sub:'+2500 problems now, and you understand the gambling odds', tag:'statistician', fx:function(){ score = round(score + 2500); }}
		]
	},
	{
		lvl: 7,
		title: 'the unit 4 test',
		text: 'related rates. a ladder is sliding down a wall and so, spiritually, are you.',
		opts: [
			{label:'grind practice problems all night', sub:'x2.2 problems per sec, x0.8 xp - you are exhausted', tag:'night grinder', fx:function(){ choiceRateMult *= 2.2; choiceXpMult *= 0.8; }},
			{label:'sleep eight hours', sub:'x1.6 xp gain and +60 problems per click', tag:'well rested', fx:function(){ choiceXpMult *= 1.6; choiceClickBonus += 60; }},
			{label:'bet everything on a generous curve', sub:'50/50: triple your problems, or lose half of them', tag:'curve gambler', fx:function(){
				if (Math.random() < 0.5){ score = round(score * 3); toast('the curve was generous. tripled.'); }
				else { score = round(score / 2); toast('there was no curve. halved.'); }
			}}
		]
	},
	{
		lvl: 12,
		title: "L'Hopital himself appears",
		text: 'a man in a powdered wig materialises over your homework and offers you a deal about indeterminate forms.',
		opts: [
			{label:'accept the rule', sub:'x2.5 problems per sec forever', tag:"L'Hopital's disciple", fx:function(){ choiceRateMult *= 2.5; }},
			{label:'demand the credit Bernoulli deserved', sub:'+150 problems per click and 25k problems', tag:'Bernoulli truther', fx:function(){ choiceClickBonus += 150; score = round(score + 25000); }},
			{label:'derive it yourself from first principles', sub:'x2 xp gain and x1.5 problems per sec', tag:'first principles', fx:function(){ choiceXpMult *= 2; choiceRateMult *= 1.5; }}
		]
	},
	{
		lvl: 20,
		title: 'exam morning',
		text: 'calculus BC at 8am, AP Physics C at 12pm, same day. you have exactly one brain.',
		opts: [
			{label:'go all in on calculus BC', sub:'x3 problems per sec', tag:'BC 5', fx:function(){ choiceRateMult *= 3; }},
			{label:'go all in on AP Physics C', sub:'+500 problems per click', tag:'Physics C 5', fx:function(){ choiceClickBonus += 500; }},
			{label:'split the difference and sit both', sub:'x1.8 problems per sec and +200 per click', tag:'double booked', fx:function(){ choiceRateMult *= 1.8; choiceClickBonus += 200; }}
		]
	},
	{
		lvl: 30,
		title: 'boot camp graduation',
		text: 'they hand you a certificate laminated in what is definitely just tape. what now?',
		opts: [
			{label:'become a teaching assistant', sub:'x4 problems per sec', tag:'the TA', fx:function(){ choiceRateMult *= 4; }},
			{label:'go pro at the calculus casino', sub:'x2 problems per sec and 10x your current problems', tag:'casino pro', fx:function(){ choiceRateMult *= 2; score = round(score * 10); }},
			{label:'enrol in boot camp again', sub:'+1000 problems per click and x2 xp - you never left', tag:'eternal student', fx:function(){ choiceClickBonus += 1000; choiceXpMult *= 2; }}
		]
	}
];

function CheckChoices(){
	if (choiceOpen || wyrOpen) return;
	if (choiceIndex >= CHOICES.length) return;
	var c = CHOICES[choiceIndex];
	if (level >= c.lvl) OpenChoice(c);
}

function OpenChoice(c){
	choiceOpen = true;
	currentChoice = c;
	menuSound();
	CloseAllPanels();
	el('choiceTitle').innerHTML = c.title;
	el('choiceText').innerHTML = c.text;

	var colors = ['#26A65B','#5C97BF','#D35400'];
	var html = '';
	for (var a = 0; a < c.opts.length; a++){
		html += '<button class="choiceOption" style="background-color:' + colors[a % 3] +
			'" onclick="PickChoice(' + a + ')"><b>' + c.opts[a].label + '</b><br><small>' + c.opts[a].sub + '</small></button>';
	}
	el('choiceOptions').innerHTML = html;
	el('choiceOverlay').style.display = 'block';
}

function PickChoice(a){
	if (!currentChoice) return;
	var o = currentChoice.opts[a];
	o.fx();
	choicesTaken.push(o.tag);
	choiceIndex++;
	choiceOpen = false;
	currentChoice = null;
	el('choiceOverlay').style.display = 'none';
	buySound();
	RenderPath();
	if (score > maxScore) maxScore = score;
	UpdateLevel();
	UpdateAll();
	CheckBackground();
	toast('path chosen: ' + o.tag);
	setTimeout(CheckChoices, 400);
}

function RenderPath(){
	if (!choicesTaken.length){ el('pathDiv').style.display = 'none'; return; }
	el('pathDiv').style.display = 'block';
	el('pathText').innerHTML = choicesTaken.join('<br>');
}

/* ---------- custom image ---------- */
el('customImage').addEventListener('change', function(e){
	var f = e.target.files[0];
	if (!f) return;
	var reader = new FileReader();
	reader.onload = function(ev){
		customArt = ev.target.result;
		el('middleIcon').src = customArt;
	};
	reader.readAsDataURL(f);
});

/* ---------- saving ---------- */
function Save(){
	el('saved').innerHTML = 'saved';
	setTimeout(function(){ el('saved').innerHTML = ''; }, 800);
	localStorage.setItem('calcBootCampSave', JSON.stringify({
		score: score, maxScore: maxScore, owned: owned, upg: upg,
		level: level, xp: xp, prestigeGain: prestigeGain,
		h: h, m: m, s: s,
		choiceRateMult: choiceRateMult, choiceClickBonus: choiceClickBonus,
		choiceXpMult: choiceXpMult, choicesTaken: choicesTaken, choiceIndex: choiceIndex,
		customArt: customArt
	}));
}

function Load(){
	var raw = localStorage.getItem('calcBootCampSave');
	if (!raw){ toast('no save found'); return; }
	var sv;
	try { sv = JSON.parse(raw); } catch (e){ toast('save is corrupted'); return; }

	score = sv.score || 0;
	maxScore = sv.maxScore || 0;
	for (var a = 0; a < PRODUCERS.length; a++) owned[PRODUCERS[a].k] = (sv.owned && sv.owned[PRODUCERS[a].k]) || 0;
	for (var b = 0; b < UPGRADES.length; b++) upg[UPGRADES[b].k] = (sv.upg && sv.upg[UPGRADES[b].k]) || 0;
	level = sv.level || 0;
	xp = sv.xp || 0;
	prestigeGain = sv.prestigeGain || 0;
	h = sv.h || 0; m = sv.m || 0; s = sv.s || 0;
	choiceRateMult = sv.choiceRateMult || 1;
	choiceClickBonus = sv.choiceClickBonus || 0;
	choiceXpMult = sv.choiceXpMult || 1;
	choicesTaken = sv.choicesTaken || [];
	choiceIndex = sv.choiceIndex || 0;
	if (sv.customArt){ customArt = sv.customArt; el('middleIcon').src = customArt; }

	RenderPath();
	UpdateLevel();
	UpdateAll();
	CheckBackground();
}

function DeleteSave(){
	OpenModal('delete your save?',
		'this erases everything, including your permanent graduation bonus. there is no undo.',
		[
			{ label:'keep it', color:'#7f8c8d' },
			{ label:'delete', color:'#c0392b', fn: function(){
				deleted = true;
				localStorage.removeItem('calcBootCampSave');
				setTimeout(function(){ location.reload(); }, 50);
			}}
		]);
}

window.onbeforeunload = function(){ if (!deleted) Save(); };

/* ---------- safety net ----------
   if anything ever throws, say so out loud instead of silently wedging the game. */
window.onerror = function(msg){
	try { toast('something broke: ' + msg); WyrDreadOff(); } catch (e) {}
	return false;
};

/* ---------- main loops ---------- */
setInterval(function(){
	try {
		if (totalDamage > 0){
			score = round(score + totalDamage / 10);
			if (score > maxScore) maxScore = score;
		}
		UpdateAll();
		CheckBackground();
	} catch (e) {
		// one bad frame must never stop the clock
	}
}, 100);

setInterval(function(){
	s++;
	if (s >= 60){ s = 0; m++; }
	if (m >= 60){ m = 0; h++; }
	el('time').innerHTML = 'played for ' + h + ':' + checkTime(m) + ':' + checkTime(s);
}, 1000);

setInterval(Save, 30000);

/* ---------- boot ---------- */
(function init(){
	CheckBackground();
	if (localStorage.getItem('calcBootCampSave')) Load();
	UpdateLevel();
	UpdateAll();
	RenderPath();
})();
