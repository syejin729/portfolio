/* 오늘끼리 — Interactive 12-Screen Prototype Engine (S01 ~ S12)
   Full client-side state, localStorage persistence, hash routing, bottom sheets,
   host approval queue, live chat & pinned notice sync, perforated ticket QR, and validation.
*/
(function () {
  const DATA = window.TODAYKKIRI_DATA;
  const STORAGE_KEY = 'todaykkiri_v2_state';
  const TAB_SCREENS = new Set(['s01', 's02', 's06', 's07', 's11']);
  const SCREEN_LIST = [
    { id: 's01', code: '01', name: '활동 발견', group: 1 },
    { id: 's02', code: '02', name: '모임 탐색', group: 1 },
    { id: 's03', code: '03', name: '초대장형 상세', group: 1 },
    { id: 's04', code: '04', name: '참여 신청', group: 1 },
    { id: 's05', code: '05', name: '신청 대기', group: 1 },
    { id: 's06', code: '06', name: '내 모임', group: 1 },
    { id: 's07', code: '07', name: '채팅 목록', group: 2 },
    { id: 's08', code: '08', name: '그룹 대화', group: 2 },
    { id: 's09', code: '09', name: '참여 티켓', group: 2 },
    { id: 's10', code: '10', name: '모임 종료', group: 2 },
    { id: 's11', code: '11', name: '모임 만들기', group: 2 },
    { id: 's12', code: '12', name: '모임 관리', group: 2 }
  ];

  const ICONS = {
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>`,
    chevron: `<svg class="item-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.5 5.5 5.5-5.5 5.5"/></svg>`,
    chevronDown: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg>`,
    search: `<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>`,
    clear: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3.5v3M16 3.5v3M3.5 10h17"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12.5h5M3 9.5h18"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5a6 6 0 0 1 12 0"/><circle cx="17" cy="9.5" r="2.5"/><path d="M16.5 14.5a4.5 4.5 0 0 1 4.5 4.5"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>`,
    ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v2M14 11v2M14 17v2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 5 5 9-10"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="m22 2-11 11"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7"/><path d="M14 11a5 5 0 0 0-7.1 0L4.1 13.8a5 5 0 0 0 7.1 7.1l1.6-1.6"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>`,
    empty: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5M8.5 11h5"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4z"/></svg>`,
    sparkle: `<svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12"><path d="M8 1.2l1.6 4.4L14 7.2l-4.4 1.6L8 13.2 6.4 8.8 2 7.2l4.4-1.6z"/></svg>`
  };

  const CATEGORY_ICONS = {
    '산책': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9"/><path d="M12 13c-3.5 0-6-2.2-6-5.5 0-2.8 2.2-5 6-5.5 3.8.5 6 2.7 6 5.5 0 3.3-2.5 5.5-6 5.5z"/><path d="M8.5 21h7"/></svg>`,
    '전시·문화': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.5"/><path d="m20.5 15.5-4.5-4.5-7 7"/></svg>`,
    '보드게임': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/></svg>`,
    '독서': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2z"/></svg>`,
    '운동': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4l-2 5 4 2-3 8"/><circle cx="15.5" cy="4.5" r="1.5" fill="currentColor"/><path d="M7.5 14.5 5 18M16.5 13l3 2"/></svg>`,
    '창작': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 9.8C21 5.9 17 3 12 3z"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="11" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor"/></svg>`
  };

  const GRAPHICS = {
    heroArc: `<svg class="hero-graphic-svg" viewBox="0 0 96 72" fill="none" aria-hidden="true">
      <circle cx="72" cy="24" r="22" fill="#4B6DE9" fill-opacity="0.10"/>
      <circle cx="48" cy="36" r="14" stroke="#385AD7" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="84" cy="44" r="5" fill="#157A5A" fill-opacity="0.24"/>
      <circle cx="32" cy="14" r="3" fill="#4B6DE9" fill-opacity="0.32"/>
      <path d="M62 15l1.4 3.6L67 20l-3.6 1.4L62 25l-1.4-3.6L57 20l3.6-1.4z" fill="#385AD7" fill-opacity="0.55"/>
    </svg>`,
    emptySearch: `<svg class="empty-illustration" viewBox="0 0 96 76" fill="none" aria-hidden="true">
      <ellipse cx="48" cy="66" rx="28" ry="5" fill="#E8ECF5"/>
      <circle cx="48" cy="36" r="26" fill="#F2F5FC"/>
      <circle cx="44" cy="34" r="14" fill="#FFFFFF" stroke="#B7C3DD" stroke-width="2.5"/>
      <path d="M54 44l10 10" stroke="#385AD7" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="44" cy="34" r="6" fill="#ECF0FF"/>
      <circle cx="70" cy="20" r="3" fill="#4B6DE9" fill-opacity="0.45"/>
      <circle cx="24" cy="22" r="2.2" fill="#157A5A" fill-opacity="0.4"/>
      <path d="M22 46l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#4B6DE9" fill-opacity="0.4"/>
    </svg>`,
    statusOrbit: (variant) => {
      const main = variant === 'success' ? '#157A5A' : '#385AD7';
      const soft = variant === 'success' ? '#E8F7F0' : '#ECF0FF';
      return `<svg class="status-orbit" viewBox="0 0 112 112" fill="none" aria-hidden="true">
        <circle cx="56" cy="56" r="50" fill="${soft}" fill-opacity="0.7"/>
        <circle cx="56" cy="56" r="44" stroke="${main}" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="4 5"/>
        <circle cx="16" cy="34" r="4" fill="${main}" fill-opacity="0.35"/>
        <circle cx="96" cy="40" r="3" fill="${main}" fill-opacity="0.45"/>
        <circle cx="90" cy="84" r="3.5" fill="#F59E0B" fill-opacity="0.45"/>
        <path d="M24 82l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="${main}" fill-opacity="0.5"/>
        <path d="M84 18l1.3 3.2 3.2 1.3-3.2 1.3L84 27l-1.3-3.2-3.2-1.3 3.2-1.3z" fill="${main}" fill-opacity="0.45"/>
      </svg>`;
    },
    lockChat: `<svg viewBox="0 0 44 44" width="44" height="44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="20" fill="#ECF0FF"/>
      <path d="M13 15.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H18.5L13 31z" fill="#FFFFFF" stroke="#385AD7" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="19" cy="20" r="1.3" fill="#385AD7"/>
      <circle cx="22.5" cy="20" r="1.3" fill="#385AD7"/>
      <circle cx="26" cy="20" r="1.3" fill="#385AD7"/>
    </svg>`,
    inviteStamp: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3.5" width="12" height="9" rx="1.8"/><path d="m2.5 4.2 5.5 4.3 5.5-4.3"/></svg>`,
    createArt: `<svg class="create-hero-art" viewBox="0 0 56 44" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="32" height="28" rx="6" transform="rotate(-6 6 8)" fill="#DFE7FF"/>
      <rect x="16" y="6" width="32" height="28" rx="6" transform="rotate(5 16 6)" fill="#FFFFFF" stroke="#385AD7" stroke-opacity="0.28" stroke-width="1.5"/>
      <path d="M27 20h10M32 15v10" stroke="#385AD7" stroke-width="2" stroke-linecap="round"/>
      <circle cx="46" cy="8" r="2.5" fill="#157A5A" fill-opacity="0.55"/>
    </svg>`,
    capacityRing: (confirmed, capacity) => {
      const pct = Math.min(100, Math.round((confirmed / Math.max(1, capacity)) * 100));
      const r = 24;
      const circ = 2 * Math.PI * r;
      const dash = (pct / 100) * circ;
      const stroke = pct >= 100 ? '#5F6876' : '#385AD7';
      return `<div class="capacity-ring" aria-label="정원 ${pct}% 확정">
        <svg viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="${r}" fill="none" stroke="#EEF1F7" stroke-width="5.5"/>
          <circle cx="30" cy="30" r="${r}" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}"/>
        </svg>
        <span class="capacity-ring-label">${pct}%</span>
      </div>`;
    }
  };

  let state = loadState();
  let toastTimer = null;
  let createDraft = getDefaultCreateDraft();
  let createErrors = {};
  let applyConsentChecked = false;
  let applyNoteDraft = '';

  function getDefaultCreateDraft() {
    const satIso = DATA.toISO(DATA.getUpcomingSaturday(new Date()));
    return {
      title: '',
      category: '산책',
      date: satIso,
      time: '15:00',
      region: '한강·여의도',
      location: '',
      capacity: 6,
      fee: '무료',
      style: '활동 중심',
      rules: ''
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.meetups) && parsed.ui) {
          return parsed;
        }
      }
    } catch (_) {
      // ignore storage errors
    }
    return DATA.createInitialState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage errors
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getMeetup(id) {
    return state.meetups.find((m) => m.id === id) || state.meetups[0];
  }

  function getCategoryMeta(cat) {
    return DATA.CATEGORY_META[cat] || DATA.CATEGORY_META['산책'];
  }

  function imgTag(src, alt, className, cat) {
    const fallback = getCategoryMeta(cat).fallback;
    return `<img class="${className}" src="${esc(src)}" alt="${esc(alt)}" onerror="this.onerror=null;this.src='${esc(fallback)}'">`;
  }

  function getNowTimeLabel() {
    const d = new Date();
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const period = h >= 12 ? '오후' : '오전';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${period} ${hour12}:${m}`;
  }

  function getMeetupDisplayStatus(m) {
    const app = state.applications[m.id];
    if (app?.status === 'confirmed') return { key: 'confirmed', label: '참여 확정', cls: 'is-confirmed' };
    if (app?.status === 'pending') return { key: 'pending', label: '신청 대기', cls: 'is-pending' };
    if (app?.status === 'completed' || m.status === 'completed') return { key: 'completed', label: '참여 완료', cls: 'is-completed' };
    if (m.status === 'closed' || m.confirmedCount >= m.capacity) return { key: 'closed', label: '모집 마감', cls: 'is-closed' };
    return { key: 'recruiting', label: '모집 중', cls: 'is-recruiting' };
  }

  function matchesDateFilter(meetupDate, filterKey, customDate) {
    if (!filterKey || filterKey === 'all') return true;
    const now = new Date();
    const todayIso = DATA.toISO(now);
    const tomorrowIso = DATA.toISO(DATA.addDays(now, 1));
    const sat = DATA.getUpcomingSaturday(now);
    const satIso = DATA.toISO(sat);
    const sunIso = DATA.toISO(DATA.addDays(sat, 1));

    if (filterKey === 'today') return meetupDate === todayIso;
    if (filterKey === 'tomorrow') return meetupDate === tomorrowIso;
    if (filterKey === 'weekend') return meetupDate === satIso || meetupDate === sunIso;
    if (filterKey === 'custom' && customDate) return meetupDate === customDate;
    return true;
  }

  function dateFilterLabel(filterKey, customDate) {
    if (filterKey === 'today') return '오늘';
    if (filterKey === 'tomorrow') return '내일';
    if (filterKey === 'weekend') return '이번 주말';
    if (filterKey === 'custom' && customDate) return DATA.formatKoreanDate(customDate);
    return '날짜';
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  }

  function getTotalUnread() {
    return Object.entries(state.chats).reduce((sum, [mid, thread]) => {
      const app = state.applications[mid];
      if (app?.status === 'confirmed' || getMeetup(mid)?.isHostedByMe) {
        return sum + (thread.unread || 0);
      }
      return sum;
    }, 0);
  }

  function ensureConfirmedChat(meetupId) {
    if (!state.chats[meetupId]) {
      const m = getMeetup(meetupId);
      state.chats[meetupId] = {
        unread: 0,
        messages: [
          {
            id: 'msg-' + Date.now(),
            sender: `운영자 ${m.hostName}`,
            isHost: true,
            isMe: false,
            text: `안녕하세요! '${m.title}' 그룹 채팅방이 열렸어요.`,
            time: getNowTimeLabel()
          }
        ]
      };
    }
  }

  // Deterministic crisp mini QR-like SVG for Ticket (S09)
  function generateQrSvg(code) {
    const size = 11;
    const cells = [];
    let seed = 0;
    for (let i = 0; i < code.length; i++) {
      seed = (seed * 31 + code.charCodeAt(i)) % 9973;
    }
    const isFinder = (r, c) =>
      (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinder(r, c)) {
          cells.push(`<rect x="${c * 8 + 4}" y="${r * 8 + 4}" width="6.5" height="6.5" rx="1.4" fill="#252A34"/>`);
        } else {
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          if ((seed % 100) < 48) {
            cells.push(`<rect x="${c * 8 + 4}" y="${r * 8 + 4}" width="6.5" height="6.5" rx="1.4" fill="#252A34"/>`);
          }
        }
      }
    }
    return `<svg viewBox="0 0 96 96" width="88" height="88" role="img" aria-label="입장 확인 코드">${cells.join('')}</svg>`;
  }

  // =========================================================
  // Navigation & Routing
  // =========================================================
  function resolveDefaultMeetupForScreen(screenId) {
    if (screenId === 's05') {
      const pending = state.meetups.find((m) => state.applications[m.id]?.status === 'pending');
      if (pending) return pending.id;
    }
    if (screenId === 's08' || screenId === 's09') {
      const currentApp = state.applications[state.ui.selectedMeetupId];
      if (currentApp?.status === 'confirmed') return state.ui.selectedMeetupId;
      const confirmed = state.meetups.find((m) => state.applications[m.id]?.status === 'confirmed');
      if (confirmed) return confirmed.id;
    }
    if (screenId === 's10') {
      const completed = state.meetups.find((m) => state.applications[m.id]?.status === 'completed' || m.status === 'completed');
      if (completed) return completed.id;
    }
    if (screenId === 's12') {
      const current = getMeetup(state.ui.selectedMeetupId);
      if (current?.isHostedByMe) return current.id;
      const hosted = state.meetups.find((m) => m.isHostedByMe);
      if (hosted) return hosted.id;
    }
    return state.ui.selectedMeetupId || state.meetups[0].id;
  }

  function navigate(screenId, opts = {}) {
    if (!SCREEN_LIST.some((s) => s.id === screenId)) screenId = 's01';

    if (opts.meetupId) {
      state.ui.selectedMeetupId = opts.meetupId;
    } else if (opts.fromRail) {
      state.ui.selectedMeetupId = resolveDefaultMeetupForScreen(screenId);
    }

    if (opts.myTab) state.ui.activeMyTab = opts.myTab;

    if (opts.pushHistory !== false && state.ui.currentScreen !== screenId && !TAB_SCREENS.has(screenId)) {
      state.ui.history.push(state.ui.currentScreen);
      if (state.ui.history.length > 15) state.ui.history.shift();
    } else if (TAB_SCREENS.has(screenId)) {
      state.ui.history = [];
    }

    if (screenId === 's04') {
      applyConsentChecked = false;
      applyNoteDraft = '';
    }

    if (screenId === 's08') {
      ensureConfirmedChat(state.ui.selectedMeetupId);
      if (state.chats[state.ui.selectedMeetupId]) {
        state.chats[state.ui.selectedMeetupId].unread = 0;
      }
    }

    state.ui.currentScreen = screenId;
    saveState();

    if (window.location.hash !== `#${screenId}`) {
      history.replaceState(null, '', `#${screenId}`);
    }

    renderActiveView();
    const activeEl = document.getElementById(`screen-${screenId}`);
    const scrollEl = activeEl?.querySelector('.screen-scroll');
    if (scrollEl) {
      scrollEl.scrollTop = screenId === 's08' ? scrollEl.scrollHeight : 0;
    }
  }

  function goBack(fallback = 's01') {
    const prev = state.ui.history.pop();
    if (prev && prev !== state.ui.currentScreen) {
      navigate(prev, { pushHistory: false });
    } else {
      navigate(fallback, { pushHistory: false });
    }
  }

  // =========================================================
  // Bottom Sheet Helpers
  // =========================================================
  function openSheet({ title, bodyHtml, footerHtml = '' }) {
    const backdrop = document.getElementById('sheet-backdrop');
    const titleEl = document.getElementById('sheet-title');
    const bodyEl = document.getElementById('sheet-body');
    const footerEl = document.getElementById('sheet-footer');
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    if (footerHtml) {
      footerEl.innerHTML = footerHtml;
      footerEl.hidden = false;
    } else {
      footerEl.innerHTML = '';
      footerEl.hidden = true;
    }
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    const backdrop = document.getElementById('sheet-backdrop');
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  // =========================================================
  // Shared Card Markup
  // =========================================================
  function renderMeetupRow(m, showFee = false) {
    const st = getMeetupDisplayStatus(m);
    const metaRight = showFee ? m.fee : `${m.region}`;
    const capPct = Math.min(100, Math.round((m.confirmedCount / Math.max(1, m.capacity)) * 100));
    return `
      <button type="button" class="meetup-item" data-open-detail="${esc(m.id)}">
        <div class="meetup-thumb-wrap ${st.key === 'closed' ? 'is-closed' : ''}">
          ${imgTag(m.image, m.title, 'meetup-thumb', m.category)}
        </div>
        <div class="meetup-info">
          <div class="meetup-title-row">
            <h3>${esc(m.title)}</h3>
          </div>
          <div class="meetup-badges">
            <span class="status-badge ${st.cls}"><span class="badge-dot" aria-hidden="true"></span>${esc(st.label)}</span>
            <span class="cat-micro">${esc(m.category)}</span>
          </div>
          <p class="meetup-meta">${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)} · ${esc(metaRight)}</p>
          <div class="mini-cap-row">
            <div class="mini-cap-bar"><div class="mini-cap-fill ${capPct >= 100 ? 'is-full' : ''}" style="width:${capPct}%"></div></div>
            <span class="mini-cap-text">${m.confirmedCount}/${m.capacity}명 참여 중</span>
          </div>
        </div>
        ${ICONS.chevron}
      </button>
    `;
  }

  // =========================================================
  // Render Chrome (Bottom Nav)
  // =========================================================
  function renderChrome() {
    const cur = state.ui.currentScreen;
    const navEl = document.getElementById('bottom-nav');
    navEl.classList.toggle('is-hidden', !TAB_SCREENS.has(cur));
    navEl.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.nav === cur);
    });

    const unread = getTotalUnread();
    const badge = document.getElementById('nav-chat-badge');
    if (unread > 0) {
      badge.textContent = unread > 9 ? '9+' : String(unread);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  // =========================================================
  // Screen Renderers (S01 ~ S12)
  // =========================================================
  function renderS01() {
    const container = document.getElementById('screen-s01');
    const activeMeetups = state.meetups.filter((m) => m.status !== 'completed');
    let preview = activeMeetups.filter((m) => {
      const matchDate = matchesDateFilter(m.date, state.ui.homeDateFilter, state.ui.homeCustomDate);
      const matchCat = !state.ui.homeCategoryFilter || m.category === state.ui.homeCategoryFilter;
      return matchDate && matchCat;
    });
    const isFallback = preview.length === 0;
    if (isFallback) {
      preview = activeMeetups.slice(0, 2);
    } else {
      preview = preview.slice(0, 3);
    }

    const customChipText =
      state.ui.homeDateFilter === 'custom' && state.ui.homeCustomDate
        ? DATA.formatKoreanDate(state.ui.homeCustomDate)
        : '날짜 선택';

    const todayChipLabel = DATA.formatKoreanDate(DATA.toISO(new Date()));

    container.innerHTML = `
      <div class="screen-scroll">
        <div class="screen-pad has-nav">
          <header class="brand-header">
            <button type="button" class="brand-btn" data-home-reset>
              <span class="wordmark">오늘끼리</span>
              <span class="brand-signal" aria-hidden="true"></span>
            </button>
            <span class="brand-date-pill">${esc(todayChipLabel)}</span>
          </header>

          <section class="home-hero-card">
            ${GRAPHICS.heroArc}
            <span class="hero-eyebrow">${ICONS.sparkle}가볍게 시작하는 오늘의 모임</span>
            <h1>오늘, 무엇을 함께할까요?</h1>
            <form class="search-field" id="s01-search-form" role="search">
              ${ICONS.search}
              <input type="search" class="search-input" id="s01-search-input" placeholder="하고 싶은 활동을 검색해 보세요" value="${esc(state.ui.exploreQuery)}">
            </form>
          </section>

          <section class="filter-section">
            <h2 class="section-label">언제 만나고 싶나요?</h2>
            <div class="date-options" role="group" aria-label="만날 날짜 선택">
              <button type="button" class="date-chip ${state.ui.homeDateFilter === 'today' ? 'is-selected' : ''}" data-home-date="today">오늘</button>
              <button type="button" class="date-chip ${state.ui.homeDateFilter === 'tomorrow' ? 'is-selected' : ''}" data-home-date="tomorrow">내일</button>
              <button type="button" class="date-chip ${state.ui.homeDateFilter === 'weekend' ? 'is-selected' : ''}" data-home-date="weekend">이번 주말</button>
              <button type="button" class="date-chip ${state.ui.homeDateFilter === 'custom' ? 'is-selected' : ''}" data-home-date="custom">${esc(customChipText)}</button>
            </div>
          </section>

          <section class="category-section">
            <h2 class="section-label">관심 있는 활동을 골라보세요</h2>
            <div class="category-grid" role="group" aria-label="관심 활동">
              ${DATA.CATEGORIES.map((cat) => {
                const cm = getCategoryMeta(cat);
                return `<button type="button" class="category-chip ${state.ui.homeCategoryFilter === cat ? 'is-selected' : ''}" data-home-cat="${esc(cat)}" style="--cat-bg:${cm.bg};--cat-fg:${cm.fg};">
                  <span class="cat-icon-badge" aria-hidden="true">${CATEGORY_ICONS[cat] || ''}</span>
                  <span>${esc(cat)}</span>
                </button>`;
              }).join('')}
            </div>
          </section>

          <section class="browse-section">
            <div class="section-topline">
              <h2 class="section-heading">모임 둘러보기</h2>
              <button type="button" class="see-all" id="s01-see-all">
                전체보기
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
              </button>
            </div>
            ${isFallback ? `<p class="meetup-submeta" style="margin:-4px 0 10px;">선택한 조건에 맞는 모임이 적어 추천 모임을 보여드려요.</p>` : ''}
            <div class="meetup-list">
              ${preview.map((m) => renderMeetupRow(m, false)).join('')}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function getFilteredExploreMeetups() {
    const q = state.ui.exploreQuery.trim().toLowerCase();
    return state.meetups.filter((m) => {
      if (m.status === 'completed') return false;
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q);
      const matchDate = matchesDateFilter(m.date, state.ui.exploreDate, state.ui.exploreCustomDate);
      const matchRegion = state.ui.exploreRegion === '전체' || m.region === state.ui.exploreRegion;
      const matchCat = state.ui.exploreCategory === '전체' || m.category === state.ui.exploreCategory;
      return matchQuery && matchDate && matchRegion && matchCat;
    });
  }

  function renderS02() {
    const container = document.getElementById('screen-s02');
    const list = getFilteredExploreMeetups();
    const hasActiveFilters =
      state.ui.exploreDate !== 'all' ||
      state.ui.exploreRegion !== '전체' ||
      state.ui.exploreCategory !== '전체' ||
      state.ui.exploreQuery.trim() !== '';

    container.innerHTML = `
      <header class="tab-page-header">
        <div>
          <h1>탐색</h1>
        </div>
        <span class="header-count">${list.length}개 모임</span>
      </header>

      <div class="explore-sticky">
        <div class="search-field" role="search">
          ${ICONS.search}
          <input type="search" class="search-input" id="s02-search-input" placeholder="활동 이름이나 키워드 검색" value="${esc(state.ui.exploreQuery)}">
          ${state.ui.exploreQuery ? `<button type="button" class="search-clear" id="s02-clear-search" aria-label="검색어 지우기">${ICONS.clear}</button>` : ''}
        </div>

        <p class="explore-filter-label">원하는 조건으로 찾아보세요</p>
        <div class="filter-pill-row">
          <button type="button" class="filter-pill ${state.ui.exploreDate !== 'all' ? 'is-active' : ''}" data-open-filter="date">
            <span class="pill-lead-icon">${ICONS.calendar}</span>
            ${esc(dateFilterLabel(state.ui.exploreDate, state.ui.exploreCustomDate))}
            ${ICONS.chevronDown}
          </button>
          <button type="button" class="filter-pill ${state.ui.exploreRegion !== '전체' ? 'is-active' : ''}" data-open-filter="region">
            <span class="pill-lead-icon">${ICONS.pin}</span>
            ${esc(state.ui.exploreRegion === '전체' ? '지역' : state.ui.exploreRegion)}
            ${ICONS.chevronDown}
          </button>
          <button type="button" class="filter-pill ${state.ui.exploreCategory !== '전체' ? 'is-active' : ''}" data-open-filter="category">
            <span class="pill-lead-icon">${ICONS.sparkle}</span>
            ${esc(state.ui.exploreCategory === '전체' ? '활동 종류' : state.ui.exploreCategory)}
            ${ICONS.chevronDown}
          </button>
        </div>
      </div>

      <div class="screen-scroll">
        <div class="screen-pad has-nav">
          <div class="explore-list-header">
            <h2 class="explore-list-title">모임 목록 <span class="explore-count-num">${list.length}</span></h2>
            <button type="button" class="text-action-btn" id="s02-filter-reset">${hasActiveFilters ? '조건 초기화' : '조건변경'}</button>
          </div>

          ${
            list.length > 0
              ? `<div class="meetup-list">${list.map((m) => renderMeetupRow(m, true)).join('')}</div>`
              : `<div class="empty-state">
                  ${GRAPHICS.emptySearch}
                  <h3>조건에 맞는 모임이 없어요</h3>
                  <p>다른 날짜나 지역, 활동 종류로<br>다시 탐색해 보세요.</p>
                  <button type="button" class="btn-secondary btn-compact" id="s02-empty-reset">필터 초기화</button>
                </div>`
          }
        </div>
      </div>
    `;
  }

  function renderS03() {
    const container = document.getElementById('screen-s03');
    const m = getMeetup(state.ui.selectedMeetupId);
    const catMeta = getCategoryMeta(m.category);
    const st = getMeetupDisplayStatus(m);
    const app = state.applications[m.id];
    const ratio = Math.min(100, Math.round((m.confirmedCount / m.capacity) * 100));

    let ctaHtml = `<button type="button" class="btn-primary is-dark" data-go-apply="${esc(m.id)}">참여 신청하기</button>`;
    if (m.isHostedByMe && st.key !== 'confirmed') {
      ctaHtml = `<button type="button" class="btn-primary is-dark" data-go-manage="${esc(m.id)}">모임 관리하기</button>`;
    } else if (app?.status === 'pending') {
      ctaHtml = `<button type="button" class="btn-secondary" data-go-pending="${esc(m.id)}">신청 대기 상태 보기</button>`;
    } else if (app?.status === 'confirmed') {
      ctaHtml = `
        <button type="button" class="btn-primary is-dark" data-go-ticket="${esc(m.id)}">오늘의 참여 티켓 보기</button>
        ${m.isHostedByMe ? `<button type="button" class="btn-ghost" data-go-manage="${esc(m.id)}">운영자 관리 페이지 열기</button>` : ''}
      `;
    } else if (app?.status === 'completed' || m.status === 'completed') {
      ctaHtml = `<button type="button" class="btn-secondary" data-go-wrapup="${esc(m.id)}">모임 마무리 보기</button>`;
    } else if (st.key === 'closed') {
      ctaHtml = `<button type="button" class="btn-primary" disabled>모집이 마감됐어요</button>`;
    }

    container.innerHTML = `
      <header class="top-bar">
        <button type="button" class="icon-btn" data-back="s02" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>모임 초대장</h1></div>
        <button type="button" class="icon-btn" id="s03-share-btn" aria-label="초대장 공유">${ICONS.share}</button>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad">
          <article class="invitation-card" style="--inv-bg:${catMeta.bg};--inv-fg:${catMeta.fg};">
            <div class="invitation-banner">
              <span class="invitation-stamp">
                ${GRAPHICS.inviteStamp}
                <span class="invitation-eyebrow">오늘끼리 INVITATION</span>
              </span>
              <span class="status-badge ${st.cls}"><span class="badge-dot"></span>${esc(st.label)}</span>
            </div>

            <div class="invitation-hero">
              ${imgTag(m.image, m.title, '', m.category)}
            </div>

            <div class="invitation-body">
              <div class="invitation-title-block">
                <h2>${esc(m.title)}</h2>
                <p>${esc(m.subtitle)}</p>
              </div>

              <div class="invitation-meta-list">
                <div class="inv-row">
                  <span class="inv-label">${ICONS.calendar}날짜 · 시간</span>
                  <span class="inv-value">${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)}</span>
                </div>
                <div class="inv-row">
                  <span class="inv-label">${ICONS.pin}장소</span>
                  <span class="inv-value">${esc(m.location)}</span>
                </div>
                <div class="inv-row">
                  <span class="inv-label">${ICONS.wallet}참여 비용</span>
                  <span class="inv-value">${esc(m.fee)}</span>
                </div>
                <div class="inv-row" style="flex-direction:column;gap:6px;">
                  <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                    <span class="inv-label">${ICONS.users}모집 현황</span>
                    <span class="inv-value">${m.confirmedCount} / ${m.capacity}명 확정</span>
                  </div>
                  <div class="capacity-wrap">
                    <div class="capacity-track"><div class="capacity-fill ${m.confirmedCount >= m.capacity ? 'is-full' : ''}" style="width:${ratio}%"></div></div>
                  </div>
                </div>
              </div>

              <div class="vibe-section">
                <h3>분위기 미리보기</h3>
                <div class="vibe-tags">
                  ${(m.tags || ['활동 중심', '초보자 가능']).map((t) => `<span class="vibe-tag">${esc(t)}</span>`).join('')}
                </div>
                <p class="invitation-note">${esc(m.description)}</p>
                <div class="host-strip">
                  <div class="avatar-circle">${esc(m.hostName.slice(0, 1))}</div>
                  <div class="host-strip-text">
                    <strong>운영자 ${esc(m.hostName)}</strong>
                    <span>${esc(m.hostIntro)}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="sticky-cta">
        ${ctaHtml}
      </div>
    `;
  }

  function renderS04() {
    const container = document.getElementById('screen-s04');
    const m = getMeetup(state.ui.selectedMeetupId);

    container.innerHTML = `
      <header class="top-bar">
        <button type="button" class="icon-btn" data-back="s03" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>참여 신청</h1></div>
        <span></span>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad">
          <h2 class="page-lead">신청 전 내용을 확인해 주세요</h2>

          <div class="summary-card">
            ${imgTag(m.image, m.title, 'summary-thumb', m.category)}
            <div class="summary-meta">
              <h3>${esc(m.title)}</h3>
              <p>${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)}</p>
              <p>${esc(m.location)} · ${esc(m.fee)}</p>
            </div>
          </div>

          <section class="checklist-section">
            <h2>참여 전 확인 사항</h2>
            <div class="checklist-card">
              <div class="checklist-row">
                <span>진행방식</span>
                <strong>${esc(m.style)}</strong>
              </div>
              <div class="checklist-row">
                <span>준비물</span>
                <strong>${esc(m.preparation)}</strong>
              </div>
              <div class="checklist-row">
                <span>참여 조건</span>
                <strong>${esc(m.condition)}</strong>
              </div>
              <div class="checklist-row">
                <span>취소 및 변경</span>
                <strong>${esc(m.cancelPolicy)}</strong>
              </div>
            </div>
          </section>

          <div class="apply-message-box">
            <label for="s04-note-input">운영자에게 한 마디 <span>(선택)</span></label>
            <input type="text" id="s04-note-input" class="field-input" maxlength="80" placeholder="가벼운 인사나 궁금한 점을 남겨보세요" value="${esc(applyNoteDraft)}">
          </div>

          <div class="consent-box ${applyConsentChecked ? 'is-checked' : ''}" id="s04-consent-box">
            <label class="consent-check">
              <input type="checkbox" id="s04-consent-check" ${applyConsentChecked ? 'checked' : ''}>
              <span class="custom-checkbox" aria-hidden="true">${ICONS.check}</span>
              <span class="consent-text">
                <strong>모임 규칙과 참여 조건을 확인했어요.</strong>
                <span>신청 결과는 내 모임에서 확인할 수 있어요.</span>
              </span>
            </label>
          </div>
        </div>
      </div>

      <div class="sticky-cta">
        <button type="button" class="btn-primary is-dark" id="s04-submit-btn" ${applyConsentChecked ? '' : 'disabled'}>신청하기</button>
      </div>
    `;
  }

  function renderS05() {
    const container = document.getElementById('screen-s05');
    const m = getMeetup(state.ui.selectedMeetupId);
    const app = state.applications[m.id];
    const isConfirmed = app?.status === 'confirmed';

    container.innerHTML = `
      <header class="top-bar is-borderless">
        <button type="button" class="icon-btn" data-back="s06" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>신청 상태</h1></div>
        <span></span>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad">
          <div class="state-hero">
            <div class="status-illustration">
              ${GRAPHICS.statusOrbit(isConfirmed ? 'success' : 'primary')}
              <div class="check-circle ${isConfirmed ? 'is-success' : ''}">
                ${ICONS.check}
              </div>
            </div>
            <h2>${isConfirmed ? '참여가 확정됐어요!' : '참여 신청이 접수됐어요'}</h2>
            <span class="status-badge ${isConfirmed ? 'is-confirmed' : 'is-pending'}">
              <span class="badge-dot"></span>${isConfirmed ? '참여 확정' : '신청 대기'}
            </span>
            <p>${isConfirmed ? '티켓과 그룹 채팅이 열렸어요.' : '참여가 확정되면 안내해 드릴게요.'}</p>
          </div>

          <div class="step-tracker" aria-label="신청 진행 단계">
            <div class="step-node is-done">
              <div class="step-dot">1</div>
              <span>신청 접수</span>
            </div>
            <div class="step-line is-done"></div>
            <div class="step-node ${isConfirmed ? 'is-done' : 'is-current'}">
              <div class="step-dot">2</div>
              <span>승인 대기</span>
            </div>
            <div class="step-line ${isConfirmed ? 'is-done' : ''}"></div>
            <div class="step-node ${isConfirmed ? 'is-done' : ''}">
              <div class="step-dot">3</div>
              <span>참여 확정</span>
            </div>
          </div>

          <div class="applied-info-card">
            <div class="applied-info-label">신청한 모임</div>
            <h3>${esc(m.title)}</h3>
            <p>${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)} · ${esc(m.location)}</p>
          </div>
        </div>
      </div>

      <div class="sticky-cta">
        <button type="button" class="btn-primary is-dark" data-go-my-upcoming>내 모임에서 상태 확인</button>
        <button type="button" class="btn-secondary" data-go-explore>다른 모임 둘러보기</button>
        ${!isConfirmed && app?.status === 'pending' ? `<button type="button" class="btn-ghost" data-cancel-apply="${esc(m.id)}">신청 취소하기</button>` : ''}
      </div>
    `;
  }

  function renderS06() {
    const container = document.getElementById('screen-s06');
    const confirmedList = state.meetups.filter((m) => state.applications[m.id]?.status === 'confirmed');
    const pendingList = state.meetups.filter((m) => state.applications[m.id]?.status === 'pending');
    const completedList = state.meetups.filter((m) => state.applications[m.id]?.status === 'completed' || m.status === 'completed');
    const hostedList = state.meetups.filter((m) => m.isHostedByMe);
    const activeTab = state.ui.activeMyTab || 'upcoming';

    let contentHtml = '';
    if (activeTab === 'upcoming') {
      contentHtml = `
        <section class="my-group-section">
          <h2>확정된 모임</h2>
          ${
            confirmedList.length
              ? confirmedList
                  .map(
                    (m) => `
                  <article class="my-meetup-card">
                    <button type="button" class="my-card-main" data-open-detail="${esc(m.id)}">
                      ${imgTag(m.image, m.title, 'my-card-thumb', m.category)}
                      <div class="my-card-body">
                        <span class="status-badge is-confirmed"><span class="badge-dot"></span>참여 확정</span>
                        <h3>${esc(m.title)}</h3>
                        <p>${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)} · ${esc(m.location)}</p>
                      </div>
                    </button>
                    <div class="my-card-actions">
                      <button type="button" class="my-card-action" data-go-ticket="${esc(m.id)}">
                        <span>오늘의 참여 티켓 보기</span>
                        ${ICONS.chevron}
                      </button>
                      <button type="button" class="my-card-action" data-go-chat="${esc(m.id)}" aria-label="채팅 열기">
                        <span>채팅</span>
                      </button>
                    </div>
                  </article>`
                  )
                  .join('')
              : `<div class="info-callout"><strong>아직 확정된 모임이 없어요</strong><p>마음에 드는 활동을 탐색해 참여를 신청해 보세요.</p></div>`
          }
        </section>

        <section class="my-group-section">
          <h2>신청 현황</h2>
          ${
            pendingList.length
              ? pendingList
                  .map(
                    (m) => `
                  <article class="my-meetup-card">
                    <button type="button" class="my-card-main" data-go-pending="${esc(m.id)}">
                      ${imgTag(m.image, m.title, 'my-card-thumb', m.category)}
                      <div class="my-card-body">
                        <span class="status-badge is-pending"><span class="badge-dot"></span>신청 대기</span>
                        <h3>${esc(m.title)}</h3>
                        <p>확정 여부를 확인 중이에요.</p>
                      </div>
                      ${ICONS.chevron}
                    </button>
                  </article>`
                  )
                  .join('')
              : `<div class="info-callout"><strong>대기 중인 신청이 없어요</strong><p>새로운 모임에 신청하면 이곳에서 상태를 확인할 수 있어요.</p></div>`
          }
        </section>
      `;
    } else if (activeTab === 'completed') {
      contentHtml = `
        <section class="my-group-section">
          <h2>다녀온 모임</h2>
          ${
            completedList.length
              ? completedList
                  .map((m) => {
                    const wrapState = state.applications[m.id]?.wrapupStatus;
                    const wrapLabel =
                      wrapState === 'reconnected'
                        ? '재연결 요청됨'
                        : wrapState === 'finished'
                        ? '마무리 완료'
                        : '참여 완료';
                    return `
                      <article class="my-meetup-card">
                        <button type="button" class="my-card-main" data-go-wrapup="${esc(m.id)}">
                          ${imgTag(m.image, m.title, 'my-card-thumb', m.category)}
                          <div class="my-card-body">
                            <span class="status-badge ${wrapState === 'reconnected' ? 'is-primary' : 'is-completed'}">${esc(wrapLabel)}</span>
                            <h3>${esc(m.title)}</h3>
                            <p>${esc(DATA.formatKoreanDate(m.date))} · ${esc(m.region)}</p>
                          </div>
                        </button>
                        <div class="my-card-actions">
                          <button type="button" class="my-card-action is-highlight" data-go-wrapup="${esc(m.id)}">
                            <span>모임 마무리 열기</span>
                            ${ICONS.chevron}
                          </button>
                        </div>
                      </article>`;
                  })
                  .join('')
              : `<div class="empty-state"><div class="empty-icon">${ICONS.calendar}</div><h3>완료된 모임이 아직 없어요</h3><p>첫 모임에 참여하고 나면 이곳에 기록됩니다.</p></div>`
          }
        </section>
      `;
    } else {
      contentHtml = `
        <section class="my-group-section">
          <h2>내가 운영하는 모임</h2>
          ${
            hostedList.length
              ? hostedList
                  .map((m) => {
                    const pendingApps = (state.hostApplicants[m.id] || []).filter((a) => a.status === 'pending').length;
                    const st = m.status === 'closed' ? { cls: 'is-closed', label: '모집 마감' } : { cls: 'is-recruiting', label: '모집 중' };
                    return `
                      <article class="my-meetup-card">
                        <button type="button" class="my-card-main" data-go-manage="${esc(m.id)}">
                          ${imgTag(m.image, m.title, 'my-card-thumb', m.category)}
                          <div class="my-card-body">
                            <div style="display:flex;gap:6px;margin-bottom:6px;">
                              <span class="status-badge ${st.cls}"><span class="badge-dot"></span>${esc(st.label)}</span>
                              ${pendingApps > 0 ? `<span class="status-badge is-pending">신청 대기 ${pendingApps}명</span>` : ''}
                            </div>
                            <h3>${esc(m.title)}</h3>
                            <p>${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)} · 확정 ${m.confirmedCount}/${m.capacity}명</p>
                          </div>
                        </button>
                        <div class="my-card-actions">
                          <button type="button" class="my-card-action is-highlight" data-go-manage="${esc(m.id)}">
                            <span>모임 관리하기</span>
                            ${ICONS.chevron}
                          </button>
                        </div>
                      </article>`;
                  })
                  .join('')
              : `<div class="empty-state"><div class="empty-icon">${ICONS.users}</div><h3>개설한 모임이 없어요</h3><p>함께하고 싶은 활동을 직접 만들어 보세요.</p></div>`
          }
          <div style="margin-top:16px;">
            <button type="button" class="btn-secondary" data-nav-direct="s11">+ 새 모임 만들기</button>
          </div>
        </section>
      `;
    }

    container.innerHTML = `
      <header class="tab-page-header">
        <div>
          <h1>내 모임</h1>
        </div>
      </header>

      <div class="segmented-tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${activeTab === 'upcoming'}" class="seg-tab ${activeTab === 'upcoming' ? 'is-active' : ''}" data-my-tab="upcoming">
          참여 예정 <span class="seg-count">${confirmedList.length + pendingList.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === 'completed'}" class="seg-tab ${activeTab === 'completed' ? 'is-active' : ''}" data-my-tab="completed">
          참여 완료 <span class="seg-count">${completedList.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === 'hosted'}" class="seg-tab ${activeTab === 'hosted' ? 'is-active' : ''}" data-my-tab="hosted">
          개설한 모임 <span class="seg-count">${hostedList.length}</span>
        </button>
      </div>

      <div class="screen-scroll">
        <div class="screen-pad has-nav">
          ${contentHtml}
        </div>
      </div>
    `;
  }

  function renderS07() {
    const container = document.getElementById('screen-s07');
    const chatMeetups = state.meetups.filter((m) => state.applications[m.id]?.status === 'confirmed');
    const pendingCount = state.meetups.filter((m) => state.applications[m.id]?.status === 'pending').length;

    container.innerHTML = `
      <header class="tab-page-header">
        <div>
          <h1>채팅</h1>
          <p class="header-subtitle">참여가 확정된 모임의 대화</p>
        </div>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad has-nav">
          ${
            chatMeetups.length
              ? `<div class="chat-list">
                  ${chatMeetups
                    .map((m) => {
                      ensureConfirmedChat(m.id);
                      const thread = state.chats[m.id];
                      const lastMsg = thread.messages[thread.messages.length - 1];
                      return `
                        <button type="button" class="chat-row" data-go-chat="${esc(m.id)}">
                          <div class="chat-avatar-wrap">
                            ${imgTag(m.image, m.title, '', m.category)}
                            <span class="chat-online-dot" aria-hidden="true"></span>
                          </div>
                          <div class="chat-row-body">
                            <div class="chat-row-top">
                              <h3>${esc(m.title)}</h3>
                              <span class="chat-time">${esc(lastMsg?.time || '')}</span>
                            </div>
                            <div class="chat-preview-line">
                              <p class="chat-preview">${esc(lastMsg ? `${lastMsg.sender === '나' ? '나: ' : ''}${lastMsg.text}` : '대화를 시작해 보세요.')}</p>
                              ${thread.unread > 0 ? `<span class="unread-pill">${thread.unread}</span>` : ''}
                            </div>
                            <div class="chat-row-tags">
                              <span class="status-badge is-confirmed"><span class="badge-dot"></span>참여 확정</span>
                              <span class="cat-micro">${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)}</span>
                            </div>
                          </div>
                        </button>`;
                    })
                    .join('')}
                </div>`
              : `<div class="empty-state">
                  <div class="empty-icon">${ICONS.chat}</div>
                  <h3>열린 대화방이 없어요</h3>
                  <p>참여가 확정되면 그룹 채팅방이 자동으로 열려요.</p>
                </div>`
          }

          <div class="info-callout">
            <div class="info-callout-graphic">${GRAPHICS.lockChat}</div>
            <strong>대화는 확정된 모임에서만 열려요</strong>
            <p>신청 대기 중인 모임은 내 모임에서<br>확정 여부를 확인해 주세요.</p>
            ${pendingCount > 0 ? `<button type="button" class="callout-link" data-go-my-upcoming>대기 중인 모임 ${pendingCount}개 확인하기 ›</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderS08() {
    const container = document.getElementById('screen-s08');
    const m = getMeetup(state.ui.selectedMeetupId);
    ensureConfirmedChat(m.id);
    const thread = state.chats[m.id];

    container.innerHTML = `
      <header class="top-bar">
        <button type="button" class="icon-btn" data-back="s07" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title">
          <h1>${esc(m.title)}</h1>
          <p>참여자 그룹 채팅 · ${m.confirmedCount}명</p>
        </div>
        <button type="button" class="icon-btn" data-go-ticket="${esc(m.id)}" aria-label="참여 티켓 보기">${ICONS.ticket}</button>
      </header>

      <button type="button" class="notice-bar" data-go-ticket="${esc(m.id)}">
        <span class="notice-tag">공지</span>
        <div class="notice-copy">
          <strong>모임 안내</strong>
          <span>${esc(m.notice || '날짜 · 장소 · 준비물은 티켓에서 확인')}</span>
        </div>
        ${ICONS.chevron}
      </button>

      <div class="screen-scroll" id="s08-scroll">
        <div class="chat-messages">
          <div class="chat-date-divider">오늘</div>
          ${thread.messages
            .map((msg) => {
              if (msg.isSystem) {
                return `<div class="chat-system-msg">${esc(msg.text)}</div>`;
              }
              if (msg.isMe) {
                return `
                  <div class="msg-row is-me">
                    <div class="msg-content">
                      <span class="msg-sender">나</span>
                      <div class="msg-bubble-line">
                        <div class="msg-bubble">${esc(msg.text)}</div>
                        <span class="msg-time">${esc(msg.time)}</span>
                      </div>
                    </div>
                  </div>`;
              }
              return `
                <div class="msg-row is-other">
                  <div class="avatar-circle is-sm">${esc(msg.sender.replace('운영자 ', '').slice(0, 1))}</div>
                  <div class="msg-content">
                    <span class="msg-sender">${esc(msg.sender)} ${msg.isHost ? '<span class="host-tag">운영자</span>' : ''}</span>
                    <div class="msg-bubble-line">
                      <div class="msg-bubble">${esc(msg.text)}</div>
                      <span class="msg-time">${esc(msg.time)}</span>
                    </div>
                  </div>
                </div>`;
            })
            .join('')}
        </div>
      </div>

      <form class="chat-composer" id="s08-chat-form">
        <div class="composer-input-wrap">
          <input type="text" id="s08-chat-input" placeholder="메시지를 입력하세요" autocomplete="off">
        </div>
        <button type="submit" class="send-btn" id="s08-send-btn" aria-label="전송" disabled>${ICONS.send}</button>
      </form>
    `;
  }

  function renderS09() {
    const container = document.getElementById('screen-s09');
    const m = getMeetup(state.ui.selectedMeetupId);

    container.innerHTML = `
      <header class="top-bar">
        <button type="button" class="icon-btn" data-back="s06" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>나의 오늘 티켓</h1></div>
        <span></span>
      </header>

      <div class="screen-scroll ticket-screen-bg">
        <div class="screen-pad">
          <h2 class="ticket-lead">참여가 확정됐어요</h2>

          <div class="ticket-card">
            <div class="ticket-top-band">
              <span class="ticket-brand-mark">${ICONS.sparkle}TODAY TICKET</span>
              <span class="status-badge is-confirmed"><span class="badge-dot"></span>참여 확정</span>
            </div>
            <div class="ticket-stub">
              <h2>${esc(m.title)}</h2>

              <div class="ticket-qr-wrap">
                <span class="qr-corner tl" aria-hidden="true"></span>
                <span class="qr-corner tr" aria-hidden="true"></span>
                <span class="qr-corner bl" aria-hidden="true"></span>
                <span class="qr-corner br" aria-hidden="true"></span>
                ${generateQrSvg(m.ticketCode || m.id)}
              </div>
              <div class="ticket-code">${esc(m.ticketCode || 'TK-1001')}</div>
            </div>

            <div class="ticket-perforation" aria-hidden="true">
              <div class="ticket-dash-line"></div>
            </div>

            <div class="ticket-details">
              <div>
                <div class="ticket-field-label">모임 일정</div>
                <div class="ticket-field-value">${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)}</div>
              </div>
              <div>
                <div class="ticket-field-label">모임 장소</div>
                <div class="ticket-field-row">
                  <div class="ticket-field-value">${esc(m.location)}</div>
                  <button type="button" class="copy-pill" data-copy-location="${esc(m.location)}">복사</button>
                </div>
                <div class="ticket-field-sub">${esc(m.locationDetail || '')}</div>
              </div>
              <div>
                <div class="ticket-field-label">준비물과 규칙</div>
                <div class="ticket-field-sub" style="color:var(--color-text-primary);font-size:13px;font-weight:500;">${esc(m.preparation)}</div>
                <div class="ticket-field-sub">${esc(m.condition)}</div>
              </div>
            </div>
          </div>

          <p class="ticket-footnote">당일 참여 정보를 확인하는 티켓입니다.</p>
        </div>
      </div>

      <div class="sticky-cta">
        <button type="button" class="btn-primary is-dark" data-go-chat="${esc(m.id)}">모임 그룹 채팅 열기</button>
        <button type="button" class="btn-ghost" data-go-wrapup="${esc(m.id)}">모임이 끝났다면? 마무리하러 가기</button>
      </div>
    `;
  }

  function renderS10() {
    const container = document.getElementById('screen-s10');
    const m = getMeetup(state.ui.selectedMeetupId);
    const wrapStatus = state.applications[m.id]?.wrapupStatus;

    container.innerHTML = `
      <header class="top-bar is-borderless">
        <button type="button" class="icon-btn" data-back="s06" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>모임 마무리</h1></div>
        <span></span>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad">
          <div class="state-hero">
            <div class="status-illustration">
              ${GRAPHICS.statusOrbit('success')}
              <div class="check-circle is-success">${ICONS.check}</div>
            </div>
            <h2>오늘의 모임이 끝났어요</h2>
            <p>이제 어떻게 할까요?</p>
            <div class="wrapup-chip">${esc(m.title)} · ${esc(m.category)}</div>
          </div>

          <div class="action-card-list">
            <button type="button" class="action-card ${wrapStatus === 'finished' ? 'is-selected' : ''}" data-wrapup-finish="${esc(m.id)}">
              <span class="action-icon">${ICONS.moon}</span>
              <div class="action-card-text">
                <strong>오늘은 여기까지</strong>
                <span>추가 연결 없이 마무리해요.</span>
              </div>
              ${ICONS.chevron}
            </button>

            <button type="button" class="action-card" data-wrapup-similar="${esc(m.category)}">
              <span class="action-icon">${ICONS.compass}</span>
              <div class="action-card-text">
                <strong>비슷한 모임 찾기</strong>
                <span>관심 활동(${esc(m.category)})을 다시 탐색해요.</span>
              </div>
              ${ICONS.chevron}
            </button>

            <button type="button" class="action-card is-highlight ${wrapStatus === 'reconnected' ? 'is-selected' : ''}" data-wrapup-reconnect="${esc(m.id)}">
              <span class="action-icon">${ICONS.link}</span>
              <div class="action-card-text">
                <strong>참여자와 다시 연결하기</strong>
                <span>서로 동의한 경우에만 연결돼요.</span>
              </div>
              ${ICONS.chevron}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderS11() {
    const container = document.getElementById('screen-s11');
    const styleOptions = ['활동 중심', '대화 중심', '고요한 집중', '체험 중심'];

    container.innerHTML = `
      <header class="tab-page-header">
        <div>
          <h1>모임 만들기</h1>
          <p class="header-subtitle">어떤 활동을 함께할까요?</p>
        </div>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad has-nav">
          <div class="create-hero-banner">
            <div>
              <strong>나만의 작은 모임 초대장</strong>
              <span>등록하면 탐색 목록과 그룹 채팅이 바로 열려요.</span>
            </div>
            ${GRAPHICS.createArt}
          </div>

          <form class="form-stack" id="s11-create-form" novalidate>
            <div class="field-group">
              <label class="field-label" for="c-title">모임 이름<span class="req">*</span></label>
              <input type="text" id="c-title" class="field-input" maxlength="40" placeholder="활동 이름을 입력해 주세요" value="${esc(createDraft.title)}">
              ${createErrors.title ? `<p class="field-error">${esc(createErrors.title)}</p>` : ''}
            </div>

            <div class="field-group">
              <span class="field-label">활동 종류<span class="req">*</span></span>
              <div class="pill-selector">
                ${DATA.CATEGORIES.map(
                  (cat) => `<button type="button" class="select-pill ${createDraft.category === cat ? 'is-selected' : ''}" data-create-cat="${esc(cat)}">${CATEGORY_ICONS[cat] || ''}<span>${esc(cat)}</span></button>`
                ).join('')}
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">날짜와 시간<span class="req">*</span></span>
              <div class="field-row-2">
                <input type="date" id="c-date" class="field-input" value="${esc(createDraft.date)}">
                <input type="time" id="c-time" class="field-input" value="${esc(createDraft.time)}">
              </div>
              ${createErrors.date ? `<p class="field-error">${esc(createErrors.date)}</p>` : ''}
            </div>

            <div class="field-group">
              <label class="field-label" for="c-region">지역 및 모임 장소<span class="req">*</span></label>
              <select id="c-region" class="field-select" style="margin-bottom:8px;">
                ${DATA.REGIONS.filter((r) => r !== '전체')
                  .map((r) => `<option value="${esc(r)}" ${createDraft.region === r ? 'selected' : ''}>${esc(r)}</option>`)
                  .join('')}
              </select>
              <input type="text" id="c-location" class="field-input" maxlength="60" placeholder="예: 여의나루역 2번 출구 앞" value="${esc(createDraft.location)}">
              ${createErrors.location ? `<p class="field-error">${esc(createErrors.location)}</p>` : ''}
            </div>

            <div class="field-group">
              <span class="field-label">인원과 비용</span>
              <div class="field-row-2">
                <input type="number" id="c-capacity" class="field-input" min="2" max="20" placeholder="모집 인원" value="${esc(createDraft.capacity)}">
                <input type="text" id="c-fee" class="field-input" placeholder="예: 무료, 10,000원" value="${esc(createDraft.fee)}">
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">진행 방식과 규칙</span>
              <div class="pill-selector" style="margin-bottom:8px;">
                ${styleOptions
                  .map((st) => `<button type="button" class="select-pill ${createDraft.style === st ? 'is-selected' : ''}" data-create-style="${esc(st)}">${esc(st)}</button>`)
                  .join('')}
              </div>
              <textarea id="c-rules" class="field-textarea" placeholder="모임 분위기, 준비물, 참여 조건을 간단히 적어주세요">${esc(createDraft.rules)}</textarea>
            </div>

            <button type="submit" class="btn-primary is-dark" style="margin-top:6px;">모임 등록하기</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderS12() {
    const container = document.getElementById('screen-s12');
    let m = getMeetup(state.ui.selectedMeetupId);
    if (!m.isHostedByMe) {
      const hosted = state.meetups.find((x) => x.isHostedByMe);
      if (hosted) m = hosted;
    }

    const applicants = state.hostApplicants[m.id] || [];
    const pendingCount = applicants.filter((a) => a.status === 'pending').length;
    const isClosed = m.status === 'closed' || m.confirmedCount >= m.capacity;

    container.innerHTML = `
      <header class="top-bar">
        <button type="button" class="icon-btn" data-back="s06" aria-label="뒤로 가기">${ICONS.back}</button>
        <div class="top-bar-title"><h1>내가 개설한 모임</h1></div>
        <button type="button" class="icon-btn" data-open-detail="${esc(m.id)}" aria-label="초대장 미리보기">${ICONS.share}</button>
      </header>

      <div class="screen-scroll">
        <div class="screen-pad">
          <h2 class="page-lead">모임 운영 정보를 확인하세요</h2>

          <article class="manage-hero-card">
            <div class="manage-hero-top">
              <div class="manage-status-bar">
                <span class="status-badge ${isClosed ? 'is-closed' : 'is-recruiting'}"><span class="badge-dot"></span>${isClosed ? '모집 마감' : '모집 중'}</span>
                <button type="button" class="toggle-status-btn" data-toggle-recruit="${esc(m.id)}">${isClosed ? '다시 모집하기' : '모집 마감하기'}</button>
              </div>
              <div class="manage-hero-flex">
                <div class="manage-hero-copy">
                  <h2>${esc(m.title)}</h2>
                  <p>${esc(DATA.formatKoreanDate(m.date))} ${esc(m.time)} · ${esc(m.location)}</p>
                </div>
                ${GRAPHICS.capacityRing(m.confirmedCount, m.capacity)}
              </div>

              <div class="manage-stats-row">
                <div class="stat-tile">
                  <strong>${m.confirmedCount}/${m.capacity}</strong>
                  <span>확정 인원</span>
                </div>
                <div class="stat-tile">
                  <strong style="${pendingCount > 0 ? 'color:var(--color-warning);' : ''}">${pendingCount}</strong>
                  <span>승인 대기</span>
                </div>
                <div class="stat-tile">
                  <strong>${esc(m.fee === '무료' ? '무료' : '유료')}</strong>
                  <span>참여 비용</span>
                </div>
              </div>
            </div>
            <button type="button" class="manage-hero-link" data-open-applicants="${esc(m.id)}">
              <span>참여 신청 현황 확인</span>
              ${ICONS.chevron}
            </button>
          </article>

          <section class="manage-section">
            <h3>개설자 관리</h3>
            <div class="action-card-list">
              <button type="button" class="action-card" data-open-applicants="${esc(m.id)}">
                <span class="action-icon">${ICONS.users}</span>
                <div class="action-card-text">
                  <strong>신청자 확인</strong>
                  <span>대기 ${pendingCount}명 · 신청 상태를 확인하고 승인해요.</span>
                </div>
                ${ICONS.chevron}
              </button>

              <button type="button" class="action-card" data-open-edit="${esc(m.id)}">
                <span class="action-icon">${ICONS.edit}</span>
                <div class="action-card-text">
                  <strong>모임 정보 변경</strong>
                  <span>일정 · 장소 · 정원 변경을 바로 반영해요.</span>
                </div>
                ${ICONS.chevron}
              </button>

              <button type="button" class="action-card" data-open-notice="${esc(m.id)}">
                <span class="action-icon">${ICONS.bell}</span>
                <div class="action-card-text">
                  <strong>모임 공지</strong>
                  <span>${esc(m.notice || '확정된 참여자에게 안내해요.')}</span>
                </div>
                ${ICONS.chevron}
              </button>
            </div>
          </section>

          <div style="margin-top:20px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn-secondary" data-open-detail="${esc(m.id)}">초대장 미리보기</button>
            <button type="button" class="btn-ghost" data-go-chat="${esc(m.id)}">그룹 채팅방 열기</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderActiveView() {
    renderChrome();
    const cur = state.ui.currentScreen;
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('is-active'));
    const active = document.getElementById(`screen-${cur}`);
    if (active) active.classList.add('is-active');

    switch (cur) {
      case 's01': renderS01(); break;
      case 's02': renderS02(); break;
      case 's03': renderS03(); break;
      case 's04': renderS04(); break;
      case 's05': renderS05(); break;
      case 's06': renderS06(); break;
      case 's07': renderS07(); break;
      case 's08': renderS08(); break;
      case 's09': renderS09(); break;
      case 's10': renderS10(); break;
      case 's11': renderS11(); break;
      case 's12': renderS12(); break;
    }
  }

  // =========================================================
  // Interactive Sheets
  // =========================================================
  function openCustomDateSheet(target) {
    const initialDate = target === 'home' ? state.ui.homeCustomDate : state.ui.exploreCustomDate;
    const todayIso = DATA.toISO(new Date());
    openSheet({
      title: '날짜 선택',
      bodyHtml: `
        <div class="field-group">
          <label class="field-label" for="sheet-date-input">만나고 싶은 날짜를 선택해 주세요</label>
          <input type="date" id="sheet-date-input" class="field-input" value="${esc(initialDate || todayIso)}">
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn-secondary" style="flex:1" id="sheet-date-clear">전체 보기</button>
        <button type="button" class="btn-primary" style="flex:1.4" id="sheet-date-apply">적용하기</button>
      `
    });

    document.getElementById('sheet-date-clear').onclick = () => {
      if (target === 'home') {
        state.ui.homeDateFilter = 'weekend';
        state.ui.homeCustomDate = '';
      } else {
        state.ui.exploreDate = 'all';
        state.ui.exploreCustomDate = '';
      }
      saveState();
      closeSheet();
      renderActiveView();
    };

    document.getElementById('sheet-date-apply').onclick = () => {
      const val = document.getElementById('sheet-date-input').value;
      if (!val) return;
      if (target === 'home') {
        state.ui.homeDateFilter = 'custom';
        state.ui.homeCustomDate = val;
      } else {
        state.ui.exploreDate = 'custom';
        state.ui.exploreCustomDate = val;
      }
      saveState();
      closeSheet();
      renderActiveView();
    };
  }

  function openExploreFilterSheet(type) {
    if (type === 'date') {
      const options = [
        { key: 'all', label: '전체 날짜' },
        { key: 'today', label: '오늘' },
        { key: 'tomorrow', label: '내일' },
        { key: 'weekend', label: '이번 주말' },
        { key: 'custom', label: '직접 날짜 선택...' }
      ];
      openSheet({
        title: '날짜 필터',
        bodyHtml: `<div class="sheet-option-list">
          ${options
            .map(
              (o) => `<button type="button" class="sheet-option ${state.ui.exploreDate === o.key ? 'is-selected' : ''}" data-pick-date="${o.key}">
                <span>${esc(o.label)}</span>
                ${state.ui.exploreDate === o.key ? '✓' : ''}
              </button>`
            )
            .join('')}
        </div>`
      });
      document.querySelectorAll('[data-pick-date]').forEach((btn) => {
        btn.onclick = () => {
          const k = btn.dataset.pickDate;
          if (k === 'custom') {
            openCustomDateSheet('explore');
            return;
          }
          state.ui.exploreDate = k;
          state.ui.exploreCustomDate = '';
          saveState();
          closeSheet();
          renderS02();
        };
      });
    } else if (type === 'region') {
      openSheet({
        title: '지역 필터',
        bodyHtml: `<div class="sheet-option-list">
          ${DATA.REGIONS.map(
            (r) => `<button type="button" class="sheet-option ${state.ui.exploreRegion === r ? 'is-selected' : ''}" data-pick-region="${esc(r)}">
              <span>${esc(r)}</span>
              ${state.ui.exploreRegion === r ? '✓' : ''}
            </button>`
          ).join('')}
        </div>`
      });
      document.querySelectorAll('[data-pick-region]').forEach((btn) => {
        btn.onclick = () => {
          state.ui.exploreRegion = btn.dataset.pickRegion;
          saveState();
          closeSheet();
          renderS02();
        };
      });
    } else if (type === 'category') {
      const cats = ['전체', ...DATA.CATEGORIES];
      openSheet({
        title: '활동 종류 필터',
        bodyHtml: `<div class="sheet-option-list">
          ${cats
            .map(
              (c) => `<button type="button" class="sheet-option ${state.ui.exploreCategory === c ? 'is-selected' : ''}" data-pick-cat="${esc(c)}">
                <span>${esc(c)}</span>
                ${state.ui.exploreCategory === c ? '✓' : ''}
              </button>`
            )
            .join('')}
        </div>`
      });
      document.querySelectorAll('[data-pick-cat]').forEach((btn) => {
        btn.onclick = () => {
          state.ui.exploreCategory = btn.dataset.pickCat;
          saveState();
          closeSheet();
          renderS02();
        };
      });
    }
  }

  function openApplicantsSheet(meetupId) {
    const m = getMeetup(meetupId);
    const list = state.hostApplicants[meetupId] || [];

    const renderList = () => {
      if (!list.length) {
        return `<div class="empty-state" style="padding:28px 12px;"><h3>아직 신청자가 없어요</h3><p>새로운 참여 신청이 들어오면 이곳에 표시됩니다.</p></div>`;
      }
      return list
        .map((a) => {
          const stCls = a.status === 'confirmed' ? 'is-confirmed' : a.status === 'rejected' ? 'is-rejected' : 'is-pending';
          const stLabel = a.status === 'confirmed' ? '승인 완료' : a.status === 'rejected' ? '거절됨' : '승인 대기';
          return `
            <div class="person-row">
              <div class="person-top">
                <div class="avatar-circle">${esc(a.name.slice(0, 1))}</div>
                <div class="person-info">
                  <strong>${esc(a.name)}</strong>
                  <span>${esc(a.intro)} · ${esc(a.time)}</span>
                </div>
                <span class="status-badge ${stCls}">${stLabel}</span>
              </div>
              ${a.note ? `<p class="person-note">"${esc(a.note)}"</p>` : ''}
              ${
                a.status === 'pending'
                  ? `<div class="person-actions">
                      <button type="button" class="btn-secondary btn-compact" style="flex:1" data-decide-app="${esc(a.id)}" data-decision="rejected">거절</button>
                      <button type="button" class="btn-primary btn-compact" style="flex:1" data-decide-app="${esc(a.id)}" data-decision="confirmed">승인하기</button>
                    </div>`
                  : ''
              }
            </div>`;
        })
        .join('');
    };

    openSheet({
      title: `신청자 확인 (${m.confirmedCount}/${m.capacity}명)`,
      bodyHtml: renderList()
    });

    document.querySelectorAll('[data-decide-app]').forEach((btn) => {
      btn.onclick = () => {
        const appId = btn.dataset.decideApp;
        const decision = btn.dataset.decision;
        const target = (state.hostApplicants[meetupId] || []).find((a) => a.id === appId);
        if (!target) return;
        target.status = decision;
        if (decision === 'confirmed') {
          m.confirmedCount = Math.min(m.capacity, m.confirmedCount + 1);
          if (m.confirmedCount >= m.capacity) m.status = 'closed';
          ensureConfirmedChat(meetupId);
          state.chats[meetupId].messages.push({
            id: 'sys-' + Date.now(),
            isSystem: true,
            text: `${target.name}님이 모임에 합류했어요.`
          });
          showToast(`${target.name}님의 참여를 승인했어요.`);
        } else {
          showToast(`${target.name}님의 신청을 거절했어요.`);
        }
        saveState();
        renderS12();
        openApplicantsSheet(meetupId);
      };
    });
  }

  function openEditMeetupSheet(meetupId) {
    const m = getMeetup(meetupId);
    openSheet({
      title: '모임 정보 변경',
      bodyHtml: `
        <div class="form-stack">
          <div class="field-group">
            <label class="field-label" for="e-title">모임 이름</label>
            <input type="text" id="e-title" class="field-input" value="${esc(m.title)}">
          </div>
          <div class="field-row-2">
            <div class="field-group">
              <label class="field-label" for="e-date">날짜</label>
              <input type="date" id="e-date" class="field-input" value="${esc(m.date)}">
            </div>
            <div class="field-group">
              <label class="field-label" for="e-time">시간</label>
              <input type="time" id="e-time" class="field-input" value="${esc(m.time)}">
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="e-location">장소</label>
            <input type="text" id="e-location" class="field-input" value="${esc(m.location)}">
          </div>
          <div class="field-row-2">
            <div class="field-group">
              <label class="field-label" for="e-capacity">모집 인원</label>
              <input type="number" id="e-capacity" class="field-input" min="2" max="20" value="${esc(m.capacity)}">
            </div>
            <div class="field-group">
              <label class="field-label" for="e-fee">참여 비용</label>
              <input type="text" id="e-fee" class="field-input" value="${esc(m.fee)}">
            </div>
          </div>
        </div>
      `,
      footerHtml: `<button type="button" class="btn-primary is-dark" id="e-save-btn">변경사항 저장</button>`
    });

    document.getElementById('e-save-btn').onclick = () => {
      const nextTitle = document.getElementById('e-title').value.trim();
      const nextDate = document.getElementById('e-date').value;
      const nextTime = document.getElementById('e-time').value;
      const nextLoc = document.getElementById('e-location').value.trim();
      const nextCap = Math.max(m.confirmedCount, Math.min(20, Number(document.getElementById('e-capacity').value) || m.capacity));
      const nextFee = document.getElementById('e-fee').value.trim() || '무료';
      if (!nextTitle || !nextLoc) {
        showToast('모임 이름과 장소를 입력해 주세요.');
        return;
      }
      m.title = nextTitle;
      m.date = nextDate || m.date;
      m.time = nextTime || m.time;
      m.location = nextLoc;
      m.capacity = nextCap;
      m.fee = nextFee;
      if (m.confirmedCount < m.capacity && m.status === 'closed') m.status = 'recruiting';
      saveState();
      closeSheet();
      renderS12();
      showToast('모임 정보가 업데이트됐어요.');
    };
  }

  function openNoticeSheet(meetupId) {
    const m = getMeetup(meetupId);
    openSheet({
      title: '모임 공지 작성',
      bodyHtml: `
        <div class="field-group">
          <label class="field-label" for="n-text">확정된 참여자에게 보낼 안내</label>
          <textarea id="n-text" class="field-textarea" placeholder="집결 위치 변경, 준비물 등 안내 내용을 입력하세요">${esc(m.notice || '')}</textarea>
          <p class="meetup-submeta" style="margin-top:8px;">등록한 공지는 그룹 채팅 상단 배너와 시스템 메시지로 즉시 반영돼요.</p>
        </div>
      `,
      footerHtml: `<button type="button" class="btn-primary is-dark" id="n-save-btn">공지 등록하기</button>`
    });

    document.getElementById('n-save-btn').onclick = () => {
      const text = document.getElementById('n-text').value.trim();
      if (!text) {
        showToast('공지 내용을 입력해 주세요.');
        return;
      }
      m.notice = text;
      ensureConfirmedChat(meetupId);
      state.chats[meetupId].messages.push({
        id: 'sys-' + Date.now(),
        isSystem: true,
        text: `[공지] ${text}`
      });
      saveState();
      closeSheet();
      renderS12();
      showToast('그룹 채팅에 새 공지를 등록했어요.');
    };
  }

  function openReconnectSheet(meetupId) {
    if (!state.pastParticipants[meetupId]) {
      state.pastParticipants[meetupId] = [
        { id: 'p-1', name: '운영자', role: '모임 안내', connected: false },
        { id: 'p-2', name: '정우', role: '참여자', connected: false }
      ];
    }
    const list = state.pastParticipants[meetupId];
    const renderBody = () => `
      <p class="meetup-meta" style="white-space:normal;margin-bottom:8px;">상대방도 동의하면 다음 모임 소식과 연락처가 서로 열려요.</p>
      ${list
        .map(
          (p) => `
          <div class="person-row">
            <div class="person-top">
              <div class="avatar-circle">${esc(p.name.slice(0, 1))}</div>
              <div class="person-info">
                <strong>${esc(p.name)}</strong>
                <span>${esc(p.role)}</span>
              </div>
              <button type="button" class="switch-btn ${p.connected ? 'is-on' : ''}" data-toggle-person="${esc(p.id)}" aria-label="${esc(p.name)} 연결 동의"></button>
            </div>
          </div>`
        )
        .join('')}
    `;

    openSheet({
      title: '참여자와 다시 연결하기',
      bodyHtml: renderBody(),
      footerHtml: `<button type="button" class="btn-primary is-dark" id="reconnect-submit-btn">선택한 참여자에게 요청</button>`
    });

    const bindToggles = () => {
      document.querySelectorAll('[data-toggle-person]').forEach((sw) => {
        sw.onclick = () => {
          const item = list.find((p) => p.id === sw.dataset.togglePerson);
          if (item) {
            item.connected = !item.connected;
            sw.classList.toggle('is-on', item.connected);
          }
        };
      });
    };
    bindToggles();

    document.getElementById('reconnect-submit-btn').onclick = () => {
      const count = list.filter((p) => p.connected).length;
      if (count === 0) {
        showToast('연결할 참여자를 1명 이상 선택해 주세요.');
        return;
      }
      if (!state.applications[meetupId]) {
        state.applications[meetupId] = { status: 'completed', wrapupStatus: 'reconnected' };
      } else {
        state.applications[meetupId].wrapupStatus = 'reconnected';
      }
      saveState();
      closeSheet();
      renderS10();
      showToast(`${count}명에게 재연결 동의를 요청했어요.`);
    };
  }

  // =========================================================
  // Event Delegation
  // =========================================================
  document.addEventListener('click', (e) => {
    const t = e.target;

    // Sheet close
    if (t.id === 'sheet-backdrop' || t.closest('#sheet-close-btn')) {
      closeSheet();
      return;
    }

    // Bottom Nav
    const navBtn = t.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.dataset.nav);
      return;
    }

    // Home brand reset
    if (t.closest('[data-home-reset]')) {
      state.ui.homeCategoryFilter = '';
      state.ui.homeDateFilter = 'weekend';
      state.ui.homeCustomDate = '';
      saveState();
      renderS01();
      return;
    }

    // Back button
    const backBtn = t.closest('[data-back]');
    if (backBtn) {
      goBack(backBtn.dataset.back);
      return;
    }

    // Direct nav helper
    const dirBtn = t.closest('[data-nav-direct]');
    if (dirBtn) {
      navigate(dirBtn.dataset.navDirect);
      return;
    }

    // S01 date chips
    const homeDateBtn = t.closest('[data-home-date]');
    if (homeDateBtn) {
      const val = homeDateBtn.dataset.homeDate;
      if (val === 'custom') {
        openCustomDateSheet('home');
      } else {
        state.ui.homeDateFilter = val;
        state.ui.homeCustomDate = '';
        saveState();
        renderS01();
      }
      return;
    }

    // S01 category chips
    const homeCatBtn = t.closest('[data-home-cat]');
    if (homeCatBtn) {
      const cat = homeCatBtn.dataset.homeCat;
      state.ui.homeCategoryFilter = state.ui.homeCategoryFilter === cat ? '' : cat;
      saveState();
      renderS01();
      return;
    }

    // S01 see all -> S02 with filters
    if (t.closest('#s01-see-all')) {
      state.ui.exploreDate = state.ui.homeDateFilter === 'custom' && !state.ui.homeCustomDate ? 'all' : state.ui.homeDateFilter;
      state.ui.exploreCustomDate = state.ui.homeCustomDate;
      state.ui.exploreCategory = state.ui.homeCategoryFilter || '전체';
      navigate('s02');
      return;
    }

    // S02 filters
    const filterBtn = t.closest('[data-open-filter]');
    if (filterBtn) {
      openExploreFilterSheet(filterBtn.dataset.openFilter);
      return;
    }

    if (t.closest('#s02-clear-search')) {
      state.ui.exploreQuery = '';
      saveState();
      renderS02();
      return;
    }

    if (t.closest('#s02-filter-reset') || t.closest('#s02-empty-reset')) {
      state.ui.exploreQuery = '';
      state.ui.exploreDate = 'all';
      state.ui.exploreCustomDate = '';
      state.ui.exploreRegion = '전체';
      state.ui.exploreCategory = '전체';
      saveState();
      renderS02();
      showToast('검색 조건을 초기화했어요.');
      return;
    }

    // Open S03 Detail
    const detailBtn = t.closest('[data-open-detail]');
    if (detailBtn) {
      navigate('s03', { meetupId: detailBtn.dataset.openDetail });
      return;
    }

    // S03 Share
    if (t.closest('#s03-share-btn')) {
      const m = getMeetup(state.ui.selectedMeetupId);
      const url = `${window.location.origin}${window.location.pathname}#s03`;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(`${m.title} — ${url}`).catch(() => {});
      }
      showToast('초대장 링크를 복사했어요.');
      return;
    }

    // Go to S04 Apply
    const applyBtn = t.closest('[data-go-apply]');
    if (applyBtn) {
      navigate('s04', { meetupId: applyBtn.dataset.goApply });
      return;
    }

    // S04 Submit Apply
    if (t.closest('#s04-submit-btn')) {
      if (!applyConsentChecked) return;
      const m = getMeetup(state.ui.selectedMeetupId);
      state.applications[m.id] = {
        status: 'pending',
        note: applyNoteDraft.trim(),
        appliedAt: '방금 전'
      };
      saveState();
      navigate('s05', { meetupId: m.id });
      return;
    }

    // Go to S05 Pending
    const pendingBtn = t.closest('[data-go-pending]');
    if (pendingBtn) {
      navigate('s05', { meetupId: pendingBtn.dataset.goPending });
      return;
    }

    // Cancel pending application
    const cancelBtn = t.closest('[data-cancel-apply]');
    if (cancelBtn) {
      const mid = cancelBtn.dataset.cancelApply;
      delete state.applications[mid];
      saveState();
      showToast('참여 신청을 취소했어요.');
      navigate('s03', { meetupId: mid, pushHistory: false });
      return;
    }

    // Go to S06 upcoming / explore
    if (t.closest('[data-go-my-upcoming]')) {
      navigate('s06', { myTab: 'upcoming' });
      return;
    }
    if (t.closest('[data-go-explore]')) {
      navigate('s02');
      return;
    }

    // S06 Segmented tabs
    const myTabBtn = t.closest('[data-my-tab]');
    if (myTabBtn) {
      state.ui.activeMyTab = myTabBtn.dataset.myTab;
      saveState();
      renderS06();
      return;
    }

    // Go to S08 Chat
    const chatBtn = t.closest('[data-go-chat]');
    if (chatBtn) {
      navigate('s08', { meetupId: chatBtn.dataset.goChat });
      return;
    }

    // Go to S09 Ticket
    const ticketBtn = t.closest('[data-go-ticket]');
    if (ticketBtn) {
      navigate('s09', { meetupId: ticketBtn.dataset.goTicket });
      return;
    }

    // S09 Copy Location
    const copyLocBtn = t.closest('[data-copy-location]');
    if (copyLocBtn) {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(copyLocBtn.dataset.copyLocation).catch(() => {});
      }
      showToast('모임 장소를 복사했어요.');
      return;
    }

    // Go to S10 Wrap-up
    const wrapBtn = t.closest('[data-go-wrapup]');
    if (wrapBtn) {
      navigate('s10', { meetupId: wrapBtn.dataset.goWrapup });
      return;
    }

    // S10 Wrap-up actions
    const finishBtn = t.closest('[data-wrapup-finish]');
    if (finishBtn) {
      const mid = finishBtn.dataset.wrapupFinish;
      if (!state.applications[mid]) {
        state.applications[mid] = { status: 'completed', wrapupStatus: 'finished' };
      } else {
        state.applications[mid].wrapupStatus = 'finished';
      }
      saveState();
      showToast('오늘 모임을 깔끔하게 마무리했어요.');
      navigate('s06', { myTab: 'completed' });
      return;
    }

    const simBtn = t.closest('[data-wrapup-similar]');
    if (simBtn) {
      state.ui.exploreCategory = simBtn.dataset.wrapupSimilar;
      state.ui.exploreDate = 'all';
      state.ui.exploreRegion = '전체';
      state.ui.exploreQuery = '';
      navigate('s02');
      showToast(`${simBtn.dataset.wrapupSimilar} 모임을 모아 보여드려요.`);
      return;
    }

    const recBtn = t.closest('[data-wrapup-reconnect]');
    if (recBtn) {
      openReconnectSheet(recBtn.dataset.wrapupReconnect);
      return;
    }

    // S11 Create selection pills
    const createCatBtn = t.closest('[data-create-cat]');
    if (createCatBtn) {
      createDraft.category = createCatBtn.dataset.createCat;
      renderS11();
      return;
    }
    const createStyleBtn = t.closest('[data-create-style]');
    if (createStyleBtn) {
      createDraft.style = createStyleBtn.dataset.createStyle;
      renderS11();
      return;
    }

    // Go to S12 Manage
    const manageBtn = t.closest('[data-go-manage]');
    if (manageBtn) {
      navigate('s12', { meetupId: manageBtn.dataset.goManage });
      return;
    }

    // S12 Actions
    const toggleBtn = t.closest('[data-toggle-recruit]');
    if (toggleBtn) {
      const m = getMeetup(toggleBtn.dataset.toggleRecruit);
      m.status = m.status === 'closed' ? 'recruiting' : 'closed';
      saveState();
      renderS12();
      showToast(m.status === 'closed' ? '모집을 마감했어요.' : '다시 모집을 시작했어요.');
      return;
    }

    const appSheetBtn = t.closest('[data-open-applicants]');
    if (appSheetBtn) {
      openApplicantsSheet(appSheetBtn.dataset.openApplicants);
      return;
    }

    const editSheetBtn = t.closest('[data-open-edit]');
    if (editSheetBtn) {
      openEditMeetupSheet(editSheetBtn.dataset.openEdit);
      return;
    }

    const noticeSheetBtn = t.closest('[data-open-notice]');
    if (noticeSheetBtn) {
      openNoticeSheet(noticeSheetBtn.dataset.openNotice);
      return;
    }
  });

  // Live Input Handlers
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 's02-search-input') {
      state.ui.exploreQuery = t.value;
      saveState();
      renderS02();
      const restored = document.getElementById('s02-search-input');
      if (restored) {
        restored.focus();
        const len = restored.value.length;
        restored.setSelectionRange(len, len);
      }
    } else if (t.id === 's04-note-input') {
      applyNoteDraft = t.value;
    } else if (t.id === 's08-chat-input') {
      const sendBtn = document.getElementById('s08-send-btn');
      if (sendBtn) sendBtn.disabled = !t.value.trim();
    } else if (t.id === 'c-title') {
      createDraft.title = t.value;
    } else if (t.id === 'c-date') {
      createDraft.date = t.value;
    } else if (t.id === 'c-time') {
      createDraft.time = t.value;
    } else if (t.id === 'c-location') {
      createDraft.location = t.value;
    } else if (t.id === 'c-capacity') {
      createDraft.capacity = t.value;
    } else if (t.id === 'c-fee') {
      createDraft.fee = t.value;
    } else if (t.id === 'c-rules') {
      createDraft.rules = t.value;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 's04-consent-check') {
      applyConsentChecked = t.checked;
      document.getElementById('s04-consent-box')?.classList.toggle('is-checked', applyConsentChecked);
      const submitBtn = document.getElementById('s04-submit-btn');
      if (submitBtn) submitBtn.disabled = !applyConsentChecked;
    } else if (t.id === 'c-region') {
      createDraft.region = t.value;
    }
  });

  // Form Submits (S01 search, S08 chat, S11 create)
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.id === 's01-search-form') {
      e.preventDefault();
      state.ui.exploreQuery = document.getElementById('s01-search-input')?.value || '';
      state.ui.exploreDate = 'all';
      state.ui.exploreCategory = '전체';
      navigate('s02');
      return;
    }

    if (f.id === 's08-chat-form') {
      e.preventDefault();
      const input = document.getElementById('s08-chat-input');
      const text = input?.value.trim();
      if (!text) return;
      const mid = state.ui.selectedMeetupId;
      ensureConfirmedChat(mid);
      const thread = state.chats[mid];
      thread.messages.push({
        id: 'msg-' + Date.now(),
        sender: '나',
        isMe: true,
        text,
        time: getNowTimeLabel()
      });
      saveState();
      renderS08();
      const scroll = document.getElementById('s08-scroll');
      if (scroll) scroll.scrollTop = scroll.scrollHeight;
      document.getElementById('s08-chat-input')?.focus();

      // Gentle simulated host acknowledgement on short chats
      const meCount = thread.messages.filter((m) => m.isMe).length;
      if (meCount === 2) {
        const m = getMeetup(mid);
        setTimeout(() => {
          state.chats[mid].messages.push({
            id: 'reply-' + Date.now(),
            sender: `운영자 ${m.hostName}`,
            isHost: true,
            isMe: false,
            text: '메시지 잘 확인했어요! 모임 당일에 뵙겠습니다 :)',
            time: getNowTimeLabel()
          });
          if (state.ui.currentScreen !== 's08' || state.ui.selectedMeetupId !== mid) {
            state.chats[mid].unread = (state.chats[mid].unread || 0) + 1;
          }
          saveState();
          if (state.ui.currentScreen === 's08' && state.ui.selectedMeetupId === mid) {
            renderS08();
            const sc = document.getElementById('s08-scroll');
            if (sc) sc.scrollTop = sc.scrollHeight;
          } else {
            renderChrome();
          }
        }, 850);
      }
      return;
    }

    if (f.id === 's11-create-form') {
      e.preventDefault();
      createErrors = {};
      if (!createDraft.title.trim()) createErrors.title = '모임 이름을 입력해 주세요.';
      if (!createDraft.date) createErrors.date = '날짜를 선택해 주세요.';
      if (!createDraft.location.trim()) createErrors.location = '모임 장소를 입력해 주세요.';

      if (Object.keys(createErrors).length > 0) {
        renderS11();
        showToast('필수 항목을 확인해 주세요.');
        return;
      }

      const newId = 'm-user-' + Date.now();
      const catMeta = getCategoryMeta(createDraft.category);
      const cap = Math.max(2, Math.min(20, Number(createDraft.capacity) || 6));
      const newMeetup = {
        id: newId,
        title: createDraft.title.trim(),
        category: createDraft.category,
        subtitle: createDraft.rules.trim() || `${createDraft.region}에서 함께 즐기는 ${createDraft.category} 모임이에요.`,
        date: createDraft.date,
        time: createDraft.time || '15:00',
        region: createDraft.region,
        location: createDraft.location.trim(),
        locationDetail: '상세 집결 안내를 공지로 업데이트할 수 있어요.',
        fee: createDraft.fee.trim() || '무료',
        capacity: cap,
        confirmedCount: 1,
        status: 'recruiting',
        style: createDraft.style,
        beginnerFriendly: true,
        tags: [createDraft.style, '초보자 가능', '신규 모임'],
        preparation: createDraft.rules.trim() || '가벼운 마음으로 참여해 주세요.',
        condition: '서로 배려하며 편하게 즐기는 분위기예요.',
        cancelPolicy: '시작 전 메시지로 미리 알려주세요.',
        hostName: '나',
        hostIntro: '오늘끼리 새 모임 호스트',
        isHostedByMe: true,
        image: catMeta.image,
        ticketCode: 'TK-' + String(Math.floor(1000 + Math.random() * 8999)),
        notice: '첫 모임이 열렸어요! 시간 맞춰 편하게 와주세요.',
        description: createDraft.rules.trim() || '함께 모여 가볍게 즐기고 이야기 나누는 새로운 모임입니다.'
      };

      state.meetups.unshift(newMeetup);
      state.applications[newId] = { status: 'confirmed', appliedAt: '방금 전' };
      state.hostApplicants[newId] = [];
      ensureConfirmedChat(newId);
      createDraft = getDefaultCreateDraft();
      createErrors = {};
      saveState();
      showToast('새 모임이 등록됐어요!');
      navigate('s12', { meetupId: newId });
    }
  });

  // Escape key closes sheet
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });

  // Initialize from hash if valid
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (SCREEN_LIST.some((s) => s.id === hash) && hash !== state.ui.currentScreen) {
      navigate(hash, { fromRail: true, pushHistory: false });
    }
  });

  const initialHash = window.location.hash.replace('#', '');
  if (SCREEN_LIST.some((s) => s.id === initialHash)) {
    state.ui.currentScreen = initialHash;
    state.ui.selectedMeetupId = resolveDefaultMeetupForScreen(initialHash);
  }
  renderActiveView();
})();
