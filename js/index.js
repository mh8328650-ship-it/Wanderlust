// 		countrySelect.addEventListener('change', (e) => populateCitiesFor(e.target.value));

// 		// Explore button: update selected destination display and dashboard country name
// 		if (exploreBtn) {
// 			exploreBtn.addEventListener('click', async () => {
// 				const country = countrySelect.value || countrySelect.options[countrySelect.selectedIndex].text;
// 				const city = (citySelect && citySelect.value) || '';
// 				const sel = document.getElementById('selected-destination');
// 				const selName = document.getElementById('selected-country-name');
// 				const selCity = document.getElementById('selected-city-name');
// 				const selFlag = document.getElementById('selected-country-flag');
// 				if (selName) selName.textContent = country;
// 				if (selCity) selCity.textContent = city ? `• ${city}` : '';
// 				if (sel) sel.classList.remove('hidden');

// 				// update dashboard header
// 				const dashTitle = document.querySelector('.dashboard-country-title h3');
// 				const dashOfficial = document.querySelector('.dashboard-country-title .official-name');
// 				if (dashTitle) dashTitle.textContent = country;
// 				if (dashOfficial) dashOfficial.textContent = country;

// 				// try to fetch flag via restcountries
// 				try {
// 					const r = await fetch('https://restcountries.com/v3.1/name/' + encodeURIComponent(country) + '?fullText=true');
// 					const data = await r.json();
// 					if (Array.isArray(data) && data[0] && data[0].flags) {
// 						if (selFlag) selFlag.src = data[0].flags.png || data[0].flags.svg || selFlag.src;
// 						const dashFlag = document.querySelector('.dashboard-country-flag');
// 						if (dashFlag) dashFlag.src = data[0].flags.png || data[0].flags.svg || dashFlag.src;
// 					}
// 				} catch (err) {
// 					// ignore
// 				}
// 			});
// 		}

// 		if (clearSelectionBtn) {
// 			clearSelectionBtn.addEventListener('click', () => {
// 				const sel = document.getElementById('selected-destination');
// 				if (sel) sel.classList.add('hidden');
// 				countrySelect.value = '';
// 				if (citySelect) citySelect.innerHTML = '';
// 			});
// 		}
// 	}

// 	function showView(name) {
// 		const id = `${name}-view`;
// 		views.forEach(v => v.id === id ? v.classList.add('active') : v.classList.remove('active'));
// 		navItems.forEach(a => a.dataset.view === name ? a.classList.add('active') : a.classList.remove('active'));
// 		pageTitle.textContent = name.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join(' ');
// 		// subtitle fallback
// 		pageSubtitle.textContent = '';
// 	}

// 	navItems.forEach(a => a.addEventListener('click', e => {
// 		e.preventDefault();
// 		const view = a.dataset.view;
// 		if (view) showView(view);
// 	}));

// 	// Default view
// 	showView('dashboard');

// 	// --- Mobile sidebar toggle ---
// 	const mobileBtn = document.getElementById('mobile-menu-btn');
// 	const sidebar = document.getElementById('sidebar');
// 	const sidebarOverlay = document.getElementById('sidebar-overlay');
// 	if (mobileBtn) mobileBtn.addEventListener('click', () => {
// 		sidebar.classList.toggle('open');
// 		sidebarOverlay.classList.toggle('active');
// 	});
// 	if (sidebarOverlay) sidebarOverlay.addEventListener('click', () => {
// 		sidebar.classList.remove('open');
// 		sidebarOverlay.classList.remove('active');
// 	});

// 	// --- Live datetime ---
// 	const currentDatetimeEl = document.getElementById('current-datetime');
// 	const countryLocalTimeEl = document.getElementById('country-local-time');
// 	function updateDatetime() {
// 		const now = new Date();
// 		if (currentDatetimeEl) currentDatetimeEl.textContent = now.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
// 		if (countryLocalTimeEl) countryLocalTimeEl.textContent = now.toLocaleTimeString();
// 	}
// 	updateDatetime(); setInterval(updateDatetime, 1000);

// 	// --- Currency converter (uses exchangerate.host) ---
// 	const convertBtn = document.getElementById('convert-btn');
// 	const swapBtn = document.getElementById('swap-currencies-btn');
// 	const fromSel = document.getElementById('currency-from');
// 	const toSel = document.getElementById('currency-to');
// 	const amountInput = document.getElementById('currency-amount');
// 	const resultEl = document.getElementById('currency-result');

// 	async function doConvert() {
// 		if (!convertBtn || !fromSel || !toSel || !amountInput || !resultEl) return;
// 		const amount = parseFloat(amountInput.value) || 0;
// 		const from = fromSel.value;
// 		const to = toSel.value;
// 		convertBtn.disabled = true;
// 		try {
// 			const res = await fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`);
// 			const data = await res.json();
// 			if (!data || typeof data.result === 'undefined') throw new Error('Conversion failed');
// 			const rate = data.info && data.info.rate ? data.info.rate : (data.result / amount || 0);
// 			const fromAmtEl = resultEl.querySelector('.conversion-from .amount');
// 			const fromCodeEl = resultEl.querySelector('.conversion-from .currency-code');
// 			const toAmtEl = resultEl.querySelector('.conversion-to .amount');
// 			const toCodeEl = resultEl.querySelector('.conversion-to .currency-code');
// 			const rateP = resultEl.querySelector('.exchange-rate-info p');
// 			const small = resultEl.querySelector('.exchange-rate-info small');

// 			if (fromAmtEl) fromAmtEl.textContent = Number(amount).toFixed(2);
// 			if (fromCodeEl) fromCodeEl.textContent = from;
// 			if (toAmtEl) toAmtEl.textContent = Number(data.result).toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 });
// 			if (toCodeEl) toCodeEl.textContent = to;
// 			if (rateP) rateP.textContent = `1 ${from} = ${rate.toFixed(6)} ${to}`;
// 			if (small) small.textContent = `Last updated: ${new Date(data.date).toLocaleDateString()}`;
// 		} catch (err) {
// 			console.error(err);
// 			alert('Currency conversion failed.');
// 		}
// 		convertBtn.disabled = false;
// 	}
// 	if (convertBtn) convertBtn.addEventListener('click', doConvert);
// 	if (swapBtn && fromSel && toSel) swapBtn.addEventListener('click', () => {
// 		const tmp = fromSel.value; fromSel.value = toSel.value; toSel.value = tmp;
// 	});

// 	// --- My Plans (LocalStorage) ---
// 	const PLANS_KEY = 'wanderlust_plans_v1';
// 	function loadPlans() { try { return JSON.parse(localStorage.getItem(PLANS_KEY)) || []; } catch { return []; } }
// 	function savePlans(plans) { localStorage.setItem(PLANS_KEY, JSON.stringify(plans)); updatePlansCount(); }
// 	function updatePlansCount() {
// 		const badge = document.getElementById('plans-count');
// 		const count = loadPlans().length;
// 		if (!badge) return;
// 		if (count > 0) { badge.textContent = count; badge.classList.remove('hidden'); } else { badge.classList.add('hidden'); }
// 	}

// 	function renderPlans(filter = 'all') {
// 		const container = document.getElementById('plans-content');
// 		if (!container) return;
// 		const plans = loadPlans();
// 		const filtered = filter === 'all' ? plans : plans.filter(p => p.type === filter);
// 		if (filtered.length === 0) {
// 			container.innerHTML = `
// 				<div class="empty-state">
// 					<div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
// 					<h3>No Saved Plans Yet</h3>
// 					<p>Start exploring and save holidays, events, or long weekends you like!</p>
// 					<button class="btn-primary" id="start-exploring-btn"><i class="fa-solid fa-compass"></i> Start Exploring</button>
// 				</div>`;
// 			return;
// 		}
// 		container.innerHTML = '';
// 		filtered.forEach(p => {
// 			const card = document.createElement('div');
// 			card.className = 'plan-card';
// 			card.innerHTML = `
// 				<div class="plan-card-type ${p.type}">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}</div>
// 				<div class="plan-card-content">
// 					<h4>${p.title}</h4>
// 					<div class="plan-card-details">
// 						<div><i class="fa-regular fa-calendar"></i> ${p.meta || ''}</div>
// 						<div><i class="fa-solid fa-location-dot"></i> ${p.location || ''}</div>
// 					</div>
// 				</div>
// 				<div class="plan-card-actions">
// 					<button class="btn-plan-remove" data-id="${p.id}"><i class="fa-solid fa-trash"></i></button>
// 				</div>`;
// 			container.appendChild(card);
// 		});
// 	}

// 	function addPlan(plan) {
// 		const plans = loadPlans();
// 		plans.push(plan);
// 		savePlans(plans);
// 		renderPlans();
// 	}

// 	function removePlan(id) {
// 		let plans = loadPlans();
// 		plans = plans.filter(p => String(p.id) !== String(id));
// 		savePlans(plans);
// 		renderPlans();
// 	}

// 	// Initial render
// 	renderPlans(); updatePlansCount();

// 	// Event delegation for save buttons and plan actions
// 	document.addEventListener('click', (e) => {
// 		const holidayBtn = e.target.closest('.holiday-action-btn');
// 		const eventSaveBtn = e.target.closest('.event-card-save');
// 		const btnEvent = e.target.closest('.btn-event');
// 		const removeBtn = e.target.closest('.btn-plan-remove');
// 		const startExplore = e.target.closest('#start-exploring-btn');
// 		const clearAll = e.target.closest('#clear-all-plans-btn');

// 		if (holidayBtn) {
// 			const card = holidayBtn.closest('.holiday-card');
// 			const title = card?.querySelector('h3')?.innerText || 'Holiday';
// 			const day = card?.querySelector('.holiday-date-box .day')?.innerText || '';
// 			const month = card?.querySelector('.holiday-date-box .month')?.innerText || '';
// 			const meta = `${day} ${month}`.trim();
// 			const plan = { id: Date.now(), type: 'holiday', title, meta };
// 			addPlan(plan);
// 			holidayBtn.classList.add('saved');
// 			return;
// 		}

// 		if (eventSaveBtn || btnEvent) {
// 			const btn = eventSaveBtn || btnEvent;
// 			const card = btn.closest('.event-card');
// 			const title = card?.querySelector('h3')?.innerText || 'Event';
// 			const info = Array.from(card?.querySelectorAll('.event-card-info div')||[]).map(d=>d.innerText).join(' • ');
// 			const plan = { id: Date.now(), type: 'event', title, meta: info };
// 			addPlan(plan);
// 			btn.classList.add('saved');
// 			return;
// 		}

// 		if (removeBtn) {
// 			const id = removeBtn.dataset.id;
// 			if (id) removePlan(id);
// 			return;
// 		}

// 		if (startExplore) {
// 			showView('dashboard');
// 			return;
// 		}

// 		if (clearAll) {
// 			if (confirm('Clear all saved plans?')) {
// 				localStorage.removeItem(PLANS_KEY);
// 				renderPlans(); updatePlansCount();
// 			}
// 			return;
// 		}
// 	});

// 	// Plans filter buttons
// 	document.querySelectorAll('.plan-filter').forEach(btn => {
// 		btn.addEventListener('click', () => {
// 			document.querySelectorAll('.plan-filter').forEach(b => b.classList.remove('active'));
// 			btn.classList.add('active');
// 			const filter = btn.dataset.filter || 'all';
// 			renderPlans(filter);
// 		});
// 	});

// });
