/**
 * Gestion du changement d'onglets (Headers, Body form, Body raw)
 */
function openTab(evt, tabId) {
	const contents = document.querySelectorAll('.tab-content');
	contents.forEach((item) => item.classList.remove('active'));

	const buttons = document.querySelectorAll('.tab-btn');
	buttons.forEach((btn) => btn.classList.remove('active'));

	document.getElementById(tabId).classList.add('active');
	evt.currentTarget.classList.add('active');
}

/**
 * Insertion dynamique d'une nouvelle ligne Clé/Valeur dans les tableaux
 */
function addNewRow(tableId) {
	const tbody = document.getElementById(tableId).querySelector('tbody');
	const row = document.createElement('tr');
	row.innerHTML = `
        <td><input type="text" placeholder="key"></td>
        <td><input type="text" placeholder="value"></td>
        <td><button class="btn-remove" onclick="this.closest('tr').remove()">✕</button></td>
    `;
	tbody.appendChild(row);
}

/**
 * Traitement du transfert de la requête à travers le Supercalculateur (Proxy local)
 */
async function handleTransfer() {
	const url = document.getElementById('url-input').value.trim();
	const method = document.getElementById('method-select').value;
	const loaderContainer = document.getElementById('xana-module');
	const statusText = document.getElementById('loader-status-text');
	const responseTerminal = document.getElementById('response-terminal');
	const codeDisplay = document.getElementById('status-code-display');
	const latencyDisplay = document.getElementById('latency-display');

	if (!url) {
		responseTerminal.textContent = "Erreur fatale : Flux d'URL cible inexistant.";
		return;
	}

	// Animation d'activation numérique (Loader XANA)
	loaderContainer.classList.add('loading');
	statusText.textContent = 'ROUTAGE PROXY EN COURS...';
	responseTerminal.textContent = 'Le Supercalculateur transite par le serveur proxy anti-CORS...';
	codeDisplay.textContent = 'PROXY...';
	codeDisplay.style.color = 'var(--lyoko-orange)';

	// Extraction des en-têtes (Headers) de l'interface graphique
	const headers = {};
	document.querySelectorAll('#table-headers tbody tr').forEach((row) => {
		const inputs = row.querySelectorAll('input');
		if (inputs[0] && inputs[0].value.trim()) {
			headers[inputs[0].value.trim()] = inputs[1].value.trim();
		}
	});

	// Extraction et formatage du Body selon l'onglet actif
	let bodyPayload = null;
	if (method !== 'GET' && method !== 'HEAD') {
		const isRawActive = document.getElementById('tab-body-raw').classList.contains('active');
		if (isRawActive) {
			bodyPayload = document.getElementById('raw-body-content').value;
		} else {
			const params = {};
			let hasParams = false;
			document.querySelectorAll('#table-body tbody tr').forEach((row) => {
				const inputs = row.querySelectorAll('input');
				if (inputs[0] && inputs[0].value.trim()) {
					params[inputs[0].value.trim()] = inputs[1].value.trim();
					hasParams = true;
				}
			});
			if (hasParams) {
				bodyPayload = JSON.stringify(params);
				// Assurer l'en-tête JSON par défaut pour le tableau de paramètres
				if (!Object.keys(headers).some((k) => k.toLowerCase() === 'content-type')) {
					headers['Content-Type'] = 'application/json';
				}
			}
		}
	}

	// Encapsulation du colis réseau pour notre route Express /api/proxy
	const proxyPackage = {
		url: url,
		method: method,
		headers: headers,
		body: bodyPayload,
	};

	try {
		// Envoi au serveur Express local (Court-circuit du CORS)
		const proxyResponse = await fetch('/api/proxy', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(proxyPackage),
		});

		const result = await proxyResponse.json();

		// Désactivation du chargement visuel
		loaderContainer.classList.remove('loading');
		statusText.textContent = 'VIRTUALISATION TERMINÉE';

		// Extraction des métriques renvoyées par Express
		latencyDisplay.textContent = result.latency;
		codeDisplay.textContent = `${result.status} ${result.statusText}`;
		codeDisplay.style.color = result.status < 400 ? '#00ff66' : '#ff2a2a';

		// Affichage intelligent selon le type de contenu reçu
		if (result.data && typeof result.data === 'object') {
			responseTerminal.textContent = JSON.stringify(result.data, null, 2);
		} else {
			responseTerminal.textContent = result.data || '// Réponse vide renvoyée par le serveur distant.';
		}
	} catch (err) {
		// Gestion des pannes du serveur local
		loaderContainer.classList.remove('loading');
		statusText.textContent = 'CRASH DU SUPERCALCULATEUR';
		latencyDisplay.textContent = '--- ms';
		codeDisplay.textContent = 'SERVER DOWN';
		codeDisplay.style.color = 'var(--xana-red)';
		responseTerminal.textContent = `Échec critique de communication avec votre serveur Express local :\n${err.message}\n\n[Vérifiez si votre terminal Node.js exécute bien toujours le serveur sur le port spécifié]`;
	}
}
