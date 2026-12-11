const FALLBACK_DATA = {
  regioes_piloto: [
    'Riacho Fundo II',
    'Recanto das Emas',
    'Samambaia Norte',
    'Samambaia Sul',
    'Águas Claras',
    'SIA / CEASA'
  ],
  categorias_genericas: [
    'Hortifruti',
    'Orgânicos',
    'Pastel e Lanches',
    'Queijos e Frios',
    'Açougue e Peixaria',
    'Roupas e Calçados',
    'Artesanato',
    'Variedades e Serviços'
  ],
  feiras: [
    {
      id: 'rf2-permanente',
      nome: 'Feira Permanente do Riacho Fundo II',
      tipo: 'Permanente',
      bairro_ra: 'Riacho Fundo II',
      endereco: 'QN 10, Conjunto 04, Lotes 04 a 06 — Riacho Fundo II, Brasília - DF',
      dias_horarios: 'Terça a domingo (diurno; autorização GDF permite extensão até 22h conforme decisão local)',
      categorias: ['Hortifruti', 'Pastel e Lanches', 'Açougue e Peixaria', 'Roupas e Calçados', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: -15.9002,
      longitude: -48.0505,
      status_dados: 'Endereço e coordenadas aproximadas confirmadas em fontes oficiais do GDF.'
    },
    {
      id: 'recanto-permanente',
      nome: 'Feira Permanente do Recanto das Emas',
      tipo: 'Permanente',
      bairro_ra: 'Recanto das Emas',
      endereco: 'Avenida Recanto das Emas, Área Especial nº 01, Centro Urbano — Recanto das Emas, DF',
      dias_horarios: 'Terça a domingo (convencional até 17h/18h; autorização GDF permite extensão até 22h)',
      categorias: ['Hortifruti', 'Pastel e Lanches', 'Queijos e Frios', 'Roupas e Calçados', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: -15.90255,
      longitude: -48.06078,
      status_dados: 'Endereço oficial confirmado; coordenadas aproximadas do centro urbano.'
    },
    {
      id: 'recanto-feira-secreta',
      nome: 'Feira Secreta do Recanto das Emas',
      tipo: 'Noturna',
      bairro_ra: 'Recanto das Emas',
      endereco: 'Quadra 104 — Recanto das Emas, DF',
      dias_horarios: 'Sábados (noturna — confirmar horário atual com a comunidade)',
      categorias: ['Pastel e Lanches', 'Artesanato', 'Roupas e Calçados', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: null,
      longitude: null,
      status_dados: 'Identificada em matéria jornalística; coordenadas e horário atual a confirmar.'
    },
    {
      id: 'samambaia-norte-202',
      nome: 'Feira Permanente de Samambaia Norte (QN 202)',
      tipo: 'Permanente',
      bairro_ra: 'Samambaia Norte',
      endereco: 'Quadra QN 202, Área Especial (Centro Urbano) — Samambaia Norte, DF',
      dias_horarios: 'Terça a domingo, das 8h às 18h (autorização GDF permite extensão até 22h)',
      categorias: ['Hortifruti', 'Pastel e Lanches', 'Queijos e Frios', 'Açougue e Peixaria', 'Roupas e Calçados', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: -15.8778,
      longitude: -48.0835,
      status_dados: 'Endereço oficial e coordenadas aproximadas da QN 202 confirmadas.'
    },
    {
      id: 'samambaia-sul-210',
      nome: 'Feira Permanente de Samambaia Sul (QN 210)',
      tipo: 'Permanente',
      bairro_ra: 'Samambaia Sul',
      endereco: 'QN 210 (próximo à Av. Roriz e Metrô Samambaia Sul) — Samambaia Sul, DF',
      dias_horarios: 'Terça a domingo, das 8h às 18h',
      categorias: ['Hortifruti', 'Pastel e Lanches', 'Queijos e Frios', 'Roupas e Calçados', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: -15.8921,
      longitude: -48.0932,
      status_dados: 'Endereço e coordenadas aproximadas da QN 210 confirmadas.'
    },
    {
      id: 'samambaia-sul-313',
      nome: 'Feira Livre da QN 313',
      tipo: 'Livre',
      bairro_ra: 'Samambaia Sul',
      endereco: 'Quadra QN 313 — Samambaia Sul, DF',
      dias_horarios: 'Fins de semana (confirmar horários locais com a comunidade)',
      categorias: ['Hortifruti', 'Pastel e Lanches', 'Variedades e Serviços'],
      barracas_destaque: [],
      latitude: null,
      longitude: null,
      status_dados: 'Ponto de feira livre local identificado; coordenadas e horário exato a confirmar.'
    },
    {
      id: 'aguas-claras-organica',
      nome: 'Feira Orgânica de Águas Claras',
      tipo: 'Orgânica',
      bairro_ra: 'Águas Claras',
      endereco: 'Av. Sibipiruna / praças centrais — Águas Claras, DF (referência regional próxima)',
      dias_horarios: 'Sábado e domingo, das 7h às 13h',
      categorias: ['Orgânicos', 'Hortifruti', 'Queijos e Frios'],
      barracas_destaque: [],
      latitude: -15.8397,
      longitude: -48.0267,
      status_dados: 'Referência regional para busca de orgânicos; confirmar ponto exato da barraca/praça.'
    },
    {
      id: 'ceasa-mercado-organico',
      nome: 'Mercado Orgânico e Agricultura Familiar (CEASA-DF)',
      tipo: 'Orgânica',
      bairro_ra: 'SIA / CEASA',
      endereco: 'SIA Trecho 10, Lote 5 — Brasília, DF (referência de abastecimento do DF)',
      dias_horarios: 'Seg a sex: 6h às 12h | Sábados (MAF/Varejão): 4h30 às 15h',
      categorias: ['Orgânicos', 'Hortifruti', 'Queijos e Frios'],
      barracas_destaque: [],
      latitude: -15.8069,
      longitude: -47.9498,
      status_dados: 'Endereço e horários oficiais da CEASA-DF.'
    }
  ]
};

const ADS_SIMULATION = [
  {
    id: 'ad-nexus',
    formato: 'top-right',
    anunciante: 'QueroMorar',
    titulo: 'Nexus Residence',
    descricao: 'Análise completa de planta, lazer e região do Nexus no canal QueroMorar.',
    cta: '▶ Ver vídeo',
    logo: 'mapadafeira/assets/anuncios/qm-icone.png',
    avatar: 'mapadafeira/assets/anuncios/qm-anderson.jpg',
    empreendimento: 'Nexus Residence'
  },
  {
    id: 'ad-esplendore',
    formato: 'side-sticky',
    anunciante: 'QueroMorar',
    titulo: 'Esplendore',
    subtitulo: 'Análise no YouTube',
    descricao: 'Assista ao episódio no YouTube do QueroMorar com todos os detalhes, localização e pontos fortes e de atenção do Esplendore.',
    cta: '▶ Assistir',
    logo: 'mapadafeira/assets/anuncios/qm-logo-horizontal.png',
    avatar: 'mapadafeira/assets/anuncios/qm-anderson.jpg',
    empreendimento: 'Esplendore'
  },
  {
    id: 'ad-infeed-esplendore',
    formato: 'in-feed',
    anunciante: 'Canal QueroMorar • YouTube',
    titulo: 'Esplendore: vale a pena? Veja a análise completa',
    descricao: 'Assista ao episódio no YouTube do QueroMorar com todos os detalhes, localização e pontos fortes e de atenção.',
    cta: 'Assistir análise no YouTube',
    logo: 'mapadafeira/assets/anuncios/qm-logo-horizontal.png',
    avatar: 'mapadafeira/assets/anuncios/qm-anderson.jpg',
    empreendimento: 'Esplendore'
  }
];

const state = {
  feiras: [],
  categorias: [],
  selectedCategory: '',
  userLocation: null,
  dismissedAds: new Set()
};

const els = {
  btnNearMe: document.getElementById('btn-near-me'),
  gpsStatus: document.getElementById('gps-status'),
  closestSection: document.getElementById('closest-section'),
  closestCard: document.getElementById('closest-card'),
  searchInput: document.getElementById('search-input'),
  raFilter: document.getElementById('ra-filter'),
  typeFilter: document.getElementById('type-filter'),
  categoryChips: document.getElementById('category-chips'),
  feirasList: document.getElementById('feiras-list'),
  topRightAd: document.getElementById('top-right-ad'),
  sideStickyAd: document.getElementById('side-sticky-ad'),
  resultsCount: document.getElementById('results-count'),
  modal: document.getElementById('detail-modal'),
  modalBody: document.getElementById('modal-body'),
  modalClose: document.getElementById('modal-close')
};

// Fórmula de Haversine para calcular distância entre dois pontos GPS (em km)
function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(km) {
  if (km == null) return null;
  if (km < 1) return `${Math.round(km * 1000)} m de você`;
  return `${km.toFixed(1).replace('.', ',')} km de você`;
}

function getMapsUrl(feira) {
  if (feira.latitude != null && feira.longitude != null) {
    return `https://www.google.com/maps/dir/?api=1&destination=${feira.latitude},${feira.longitude}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(feira.endereco)}`;
}

function getBadgeClass(tipo) {
  const t = tipo.toLowerCase();
  if (t.includes('orgân')) return 'badge-organica';
  if (t.includes('noturna')) return 'badge-noturna';
  if (t.includes('livre')) return 'badge-livre';
  return 'badge-permanente';
}

function createCardHtml(feira, { highlight = false } = {}) {
  const distText = formatDistance(feira.distanceKm);
  const tagsHtml = feira.categorias.map((c) => `<span class="tag">${c}</span>`).join('');

  return `
    <article class="feira-card ${highlight ? 'is-closest' : ''}">
      <div class="card-top">
        <span class="badge ${getBadgeClass(feira.tipo)}">${feira.tipo}</span>
        ${distText ? `<span class="distance-pill">${distText}</span>` : ''}
      </div>
      <h3 class="card-title">${feira.nome}</h3>
      <div class="card-ra">${feira.bairro_ra}</div>
      <p class="card-info"><strong>Endereço:</strong> ${feira.endereco}</p>
      <p class="card-info"><strong>Horário:</strong> ${feira.dias_horarios}</p>
      <div class="card-tags">${tagsHtml}</div>
      <div class="card-actions">
        <button type="button" class="btn-outline" data-detail-id="${feira.id}">Ver detalhes</button>
        <a class="btn-maps" href="${getMapsUrl(feira)}" target="_blank" rel="noopener noreferrer">Como chegar</a>
      </div>
    </article>
  `;
}

function createInFeedAdHtml(ad) {
  if (state.dismissedAds.has(ad.id)) return '';
  return `
    <aside class="ad-card ad-infeed" aria-label="Anúncio patrocinado">
      <div class="ad-header">
        <span class="ad-badge">Publicidade • ${ad.anunciante}</span>
        <button type="button" class="ad-dismiss-sm" data-dismiss-ad="${ad.id}" aria-label="Ocultar anúncio">&times;</button>
      </div>
      <div class="ad-brand-row">
        <img src="${ad.logo}" alt="Logo QueroMorar" class="ad-logo-horizontal" />
      </div>
      <div class="ad-content-row">
        <img src="${ad.avatar}" alt="Apresentador Anderson — QueroMorar" class="ad-avatar" />
        <div class="ad-text">
          <h3 class="ad-title">${ad.titulo}</h3>
          <p class="ad-desc">${ad.descricao}</p>
        </div>
      </div>
      <div class="ad-actions">
        <button type="button" class="btn-ad" data-open-ad="${ad.id}">
          ▶ ${ad.cta}
        </button>
      </div>
    </aside>
  `;
}

function renderAds() {
  const topAd = ADS_SIMULATION.find((a) => a.formato === 'top-right');
  if (!topAd || state.dismissedAds.has(topAd.id)) {
    els.topRightAd.classList.add('hidden');
    els.topRightAd.innerHTML = '';
  } else {
    els.topRightAd.classList.remove('hidden');
    els.topRightAd.innerHTML = `
      <div class="mini-ad-card">
        <div class="mini-ad-top">
          <span class="mini-ad-tag">Publi</span>
          <button type="button" class="ad-dismiss-sm" data-dismiss-ad="${topAd.id}" aria-label="Fechar anúncio">&times;</button>
        </div>
        <div class="mini-ad-body">
          <img src="${topAd.logo}" alt="QueroMorar" class="mini-ad-icon" />
          <div class="mini-ad-title">${topAd.titulo}</div>
        </div>
        <button type="button" class="mini-ad-btn" data-open-ad="${topAd.id}">${topAd.cta}</button>
      </div>
    `;
  }

  const sideAd = ADS_SIMULATION.find((a) => a.formato === 'side-sticky');
  if (!sideAd || state.dismissedAds.has(sideAd.id)) {
    els.sideStickyAd.classList.add('hidden');
    els.sideStickyAd.innerHTML = '';
  } else {
    els.sideStickyAd.classList.remove('hidden');
    els.sideStickyAd.innerHTML = `
      <div class="side-ad-card">
        <div class="side-ad-top">
          <span class="side-ad-tag">Publi</span>
          <button type="button" class="ad-dismiss-sm" data-dismiss-ad="${sideAd.id}" aria-label="Fechar banner lateral">&times;</button>
        </div>
        <img src="${sideAd.logo}" alt="QueroMorar" class="side-ad-logo" />
        <img src="${sideAd.avatar}" alt="Anderson — QueroMorar" class="side-ad-avatar" />
        <h3 class="side-ad-title">${sideAd.titulo}</h3>
        <p class="side-ad-sub">${sideAd.subtitulo}</p>
        <button type="button" class="side-ad-btn" data-open-ad="${sideAd.id}">${sideAd.cta}</button>
      </div>
    `;
  }
}

function openAdPreviewModal(adId) {
  const ad = ADS_SIMULATION.find((a) => a.id === adId);
  if (!ad) return;

  els.modalBody.innerHTML = `
    <span class="ad-badge">Simulação de Anúncio • YouTube</span>
    <h2 id="modal-title" class="card-title" style="margin-top:10px;">${ad.titulo}</h2>
    <p class="card-info"><strong>Canal:</strong> QueroMorar (Análise de ${ad.empreendimento})</p>
    <p class="card-info">${ad.descricao}</p>
    <div class="modal-note">
      <strong>Como funcionaria no app real:</strong> ao tocar no botão, o usuário seria levado direto para o vídeo da análise de <strong>${ad.empreendimento}</strong> no YouTube do canal QueroMorar (ou para o link patrocinado configurado pelo anunciante).
    </div>
    <div class="card-actions">
      <a class="btn-maps" href="https://www.youtube.com/results?search_query=QueroMorar+${encodeURIComponent(ad.empreendimento)}" target="_blank" rel="noopener noreferrer">Buscar no YouTube</a>
    </div>
  `;
  els.modal.classList.remove('hidden');
}

function openModal(feiraId) {
  const feira = state.feiras.find((f) => f.id === feiraId);
  if (!feira) return;

  const barracasHtml = feira.barracas_destaque.length
    ? `<ul>${feira.barracas_destaque.map((b) => `<li>${b}</li>`).join('')}</ul>`
    : '<p class="card-info">Lista de barracas ainda em mapeamento para esta feira.</p>';

  els.modalBody.innerHTML = `
    <span class="badge ${getBadgeClass(feira.tipo)}">${feira.tipo}</span>
    <h2 id="modal-title" class="card-title" style="margin-top:10px;">${feira.nome}</h2>
    <div class="card-ra">${feira.bairro_ra}</div>
    <p class="card-info"><strong>Endereço:</strong> ${feira.endereco}</p>
    <p class="card-info"><strong>Funcionamento:</strong> ${feira.dias_horarios}</p>
    <div class="card-tags" style="margin:12px 0;">
      ${feira.categorias.map((c) => `<span class="tag">${c}</span>`).join('')}
    </div>
    <h3 style="font-size:0.95rem;margin:14px 0 6px;">Barracas / Boxes</h3>
    ${barracasHtml}
    <div class="modal-note">
      <strong>Status dos dados:</strong> ${feira.status_dados}
    </div>
    <div class="card-actions">
      <a class="btn-maps" href="${getMapsUrl(feira)}" target="_blank" rel="noopener noreferrer">Abrir rota no Google Maps</a>
    </div>
  `;

  els.modal.classList.remove('hidden');
}

function closeModal() {
  els.modal.classList.add('hidden');
}

function applyFilters() {
  const query = els.searchInput.value.trim().toLowerCase();
  const ra = els.raFilter.value;
  const tipo = els.typeFilter.value;

  let list = state.feiras.map((f) => {
    const distanceKm =
      state.userLocation && f.latitude != null && f.longitude != null
        ? haversineKm(state.userLocation.lat, state.userLocation.lng, f.latitude, f.longitude)
        : null;
    return { ...f, distanceKm };
  });

  if (state.userLocation) {
    list.sort((a, b) => {
      if (a.distanceKm == null && b.distanceKm == null) return 0;
      if (a.distanceKm == null) return 1;
      if (b.distanceKm == null) return -1;
      return a.distanceKm - b.distanceKm;
    });

    const nearest = list.find((f) => f.distanceKm != null);
    if (nearest) {
      els.closestSection.classList.remove('hidden');
      els.closestCard.innerHTML = createCardHtml(nearest, { highlight: true });
    }
  } else {
    els.closestSection.classList.add('hidden');
  }

  const filtered = list.filter((f) => {
    if (ra !== 'todas' && f.bairro_ra !== ra) return false;
    if (tipo !== 'todos' && !f.tipo.toLowerCase().includes(tipo.toLowerCase())) return false;
    if (state.selectedCategory && !f.categorias.includes(state.selectedCategory)) return false;
    if (query) {
      const haystack = `${f.nome} ${f.bairro_ra} ${f.endereco} ${f.categorias.join(' ')}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  els.resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'feira' : 'feiras'}`;

  if (filtered.length === 0) {
    els.feirasList.innerHTML = `
      <div class="empty-state">
        Nenhuma feira encontrada com esses filtros.<br/>
        Tente limpar a busca ou selecionar "Todas as regiões".
      </div>
    `;
    renderAds();
    return;
  }

  const inFeedAd = ADS_SIMULATION.find((a) => a.formato === 'in-feed');
  const insertAfterIndex = filtered.length >= 2 ? 1 : 0;

  els.feirasList.innerHTML = filtered
    .map((f, idx) => {
      const card = createCardHtml(f);
      if (inFeedAd && idx === insertAfterIndex) {
        return card + createInFeedAdHtml(inFeedAd);
      }
      return card;
    })
    .join('');

  renderAds();
}

function setUserLocation(lat, lng, label) {
  state.userLocation = { lat, lng };
  els.gpsStatus.classList.remove('error');
  els.gpsStatus.textContent = label;
  applyFilters();
  els.closestSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function requestRealGps() {
  if (!('geolocation' in navigator)) {
    els.gpsStatus.classList.add('error');
    els.gpsStatus.textContent = 'Seu navegador não suporta GPS. Use os botões de teste acima.';
    return;
  }

  els.gpsStatus.classList.remove('error');
  els.gpsStatus.textContent = 'Buscando sua localização via GPS...';

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      setUserLocation(
        pos.coords.latitude,
        pos.coords.longitude,
        'Localização obtida! Mostrando as feiras mais próximas primeiro.'
      );
    },
    (err) => {
      els.gpsStatus.classList.add('error');
      if (err && err.code === 1) {
        els.gpsStatus.textContent =
          'Permissão de localização negada. Libere o GPS no navegador ou use os botões de teste.';
      } else {
        els.gpsStatus.textContent =
          'Não foi possível obter o GPS agora. Você pode testar pelos botões de região acima.';
      }
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

function populateFilters() {
  const regions = [...new Set(state.feiras.map((f) => f.bairro_ra))];
  regions.forEach((ra) => {
    const opt = document.createElement('option');
    opt.value = ra;
    opt.textContent = ra;
    els.raFilter.appendChild(opt);
  });

  els.categoryChips.innerHTML = state.categorias
    .map((cat) => `<button type="button" class="chip" data-cat="${cat}">${cat}</button>`)
    .join('');
}

async function init() {
  try {
    const res = await fetch('./mapadafeira/dados/feiras-piloto.json');
    if (!res.ok) throw new Error('Falha ao carregar JSON');
    const data = await res.json();
    state.feiras = data.feiras;
    state.categorias = data.categorias_genericas;
  } catch {
    state.feiras = FALLBACK_DATA.feiras;
    state.categorias = FALLBACK_DATA.categorias_genericas;
  }

  populateFilters();
  applyFilters();

  els.btnNearMe.addEventListener('click', requestRealGps);
  els.searchInput.addEventListener('input', applyFilters);
  els.raFilter.addEventListener('change', applyFilters);
  els.typeFilter.addEventListener('change', applyFilters);

  document.querySelectorAll('[data-sim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [lat, lng, name] = btn.dataset.sim.split(',');
      setUserLocation(Number(lat), Number(lng), `Simulando localização em: ${name}`);
    });
  });

  els.categoryChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    const cat = btn.dataset.cat;
    state.selectedCategory = state.selectedCategory === cat ? '' : cat;
    els.categoryChips.querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.cat === state.selectedCategory);
    });
    applyFilters();
  });

  document.body.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-detail-id]');
    if (detailBtn) {
      openModal(detailBtn.dataset.detailId);
      return;
    }

    const adOpenBtn = e.target.closest('[data-open-ad]');
    if (adOpenBtn) {
      openAdPreviewModal(adOpenBtn.dataset.openAd);
      return;
    }

    const adDismissBtn = e.target.closest('[data-dismiss-ad]');
    if (adDismissBtn) {
      state.dismissedAds.add(adDismissBtn.dataset.dismissAd);
      applyFilters();
    }
  });

  els.modalClose.addEventListener('click', closeModal);
  els.modal.addEventListener('click', (e) => {
    if (e.target === els.modal) closeModal();
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    // SW desativado nesta subpágina para não interferir na raiz
  }
}

init();
