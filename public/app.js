// 海苔英语成长记 · 核心引擎（A版剪纸童书风 + 三条核心学习流程 + 全功能保留 + 宝宝护眼多游戏）
(function () {
  const DATA = window.ENGLISH_DATA;
  const KIDS = window.KIDS_CAMBRIDGE || window.KIDS_DATA;
  const USERS_LS_KEY = 'nori_english_users_v2';
  const CUR_UID_LS_KEY = 'nori_english_cur_uid_v2';
  const DARK_LS_KEY = 'english_comic_dark_v1';
  const STEALTH_LS_KEY = 'english_comic_stealth_v1';
  const EBBINGHAUS_DAYS = [1, 2, 4, 7, 15, 30];

  const DEFAULT_USERS = [
    { id: 'main', name: '海苔爸爸', ageMode: 'adult', theme: 'dad', badgeColor: '#057751' },
    { id: 'nori_mom', name: '海苔妈妈', ageMode: 'adult', theme: 'mom', badgeColor: '#C25968' },
    { id: 'nori_kid', name: '小海苔', ageMode: 'kids', theme: 'nori', badgeColor: '#E87A24' }
  ];

  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const addDays = (dateStr, days) => {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  function normalizeUsersList(arr) {
    if (!Array.isArray(arr) || !arr.length) return DEFAULT_USERS.slice();
    const isOldDefault = arr.length === 2 && arr[0].id === 'main' && arr[0].name === '我' && arr[1].id === 'baby1';
    if (isOldDefault) return DEFAULT_USERS.slice();
    return arr.map((u) => {
      const theme = u.theme || (u.ageMode === 'kids' ? 'nori' : (u.id === 'nori_mom' ? 'mom' : 'dad'));
      const badgeColor = u.badgeColor || (theme === 'mom' ? '#C25968' : (theme === 'nori' ? '#E87A24' : '#057751'));
      return { ...u, theme, badgeColor };
    });
  }

  function loadUsersLocal() {
    try {
      const raw = localStorage.getItem(USERS_LS_KEY);
      if (!raw) return DEFAULT_USERS.slice();
      return normalizeUsersList(JSON.parse(raw));
    } catch {
      return DEFAULT_USERS.slice();
    }
  }

  let users = loadUsersLocal();
  let currentUserId = localStorage.getItem(CUR_UID_LS_KEY) || users[0].id;
  if (!users.some((u) => u.id === currentUserId)) currentUserId = users[0].id;

  const getCurrentUser = () => users.find((u) => u.id === currentUserId) || users[0];
  const userLsKey = (uid) => (uid === 'main' ? 'english_comic_studio_v1' : `english_comic_user_${uid}`);

  function getPersonaAssets(user = getCurrentUser()) {
    const theme = user && user.theme ? user.theme : (user && user.ageMode === 'kids' ? 'nori' : 'dad');
    if (theme === 'mom') {
      return {
        avatar: 'assets/avatar-mom.png',
        homeHero: 'assets/hero-mom.png',
        wordBanner: 'assets/scene-grammar-mom.png',
        grammarBanner: 'assets/scene-grammar-mom.png',
        storyBanner: 'assets/scene-story-mom.png',
        speakBanner: 'assets/scene-grammar-mom.png',
        praiseImg: 'assets/praise-mom.png'
      };
    }
    if (theme === 'nori') {
      return {
        avatar: 'assets/avatar-baby.png',
        homeHero: 'assets/hero-baby.png',
        wordBanner: 'assets/scene-word-dad.png',
        grammarBanner: 'assets/hero-baby.png',
        storyBanner: 'assets/scene-story-mom.png',
        speakBanner: 'assets/scene-speak-dad.png',
        praiseImg: 'assets/avatar-baby.png'
      };
    }
    return {
      avatar: 'assets/avatar-dad.png',
      homeHero: 'assets/hero-dad.png',
      wordBanner: 'assets/scene-word-dad.png',
      grammarBanner: 'assets/hero-dad.png',
      storyBanner: 'assets/hero-dad.png',
      speakBanner: 'assets/scene-speak-dad.png',
      praiseImg: 'assets/avatar-dad.png'
    };
  }

  function refreshFamilyWeekEntryLabel() {
    let label = '帮爸爸找眼镜';
    try {
      const raw = localStorage.getItem('nori_family_week_v1:' + currentUserId);
      const fw = raw ? JSON.parse(raw) : null;
      const p0 = fw && fw[0];
      if (p0 && p0.done) label = '再演一次';
      else if (p0 && p0.step > 0) label = '继续找眼镜';
    } catch {}
    ['btn-fw-glasses-adult', 'btn-fw-glasses-kids'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = label;
    });
  }

  const defaultState = () => ({
    xp: 0,
    checkins: [],
    wordProgress: {},
    todayStats: { date: todayStr(), wordsDone: 0, quizDone: 0, speakDone: 0, wrongWords: [] },
    reminder: { enabled: false, time: '20:30', lastNotifiedDate: '' },
    articlesDone: [],
    customArticles: [],
    lastArticleId: '',
    lastArticleStep: 'study',
    matchBestScore: 0,
    kidsHeard: [],
    kidsGamesWon: 0,
    kidsPhrasesSaid: []
  });

  function sanitizeState(rawObj) {
    const st = Object.assign(defaultState(), rawObj || {});
    if (!st.todayStats || st.todayStats.date !== todayStr()) {
      st.todayStats = { date: todayStr(), wordsDone: 0, quizDone: 0, speakDone: 0, wrongWords: [] };
    }
    if (!Array.isArray(st.checkins)) st.checkins = [];
    if (!Array.isArray(st.articlesDone)) st.articlesDone = [];
    if (!Array.isArray(st.customArticles)) st.customArticles = [];
    if (!Array.isArray(st.kidsHeard)) st.kidsHeard = [];
    if (!Array.isArray(st.kidsPhrasesSaid)) st.kidsPhrasesSaid = [];
    if (!st.wordProgress || typeof st.wordProgress !== 'object') st.wordProgress = {};
    return st;
  }

  function loadState(uid = currentUserId) {
    try {
      const raw = localStorage.getItem(userLsKey(uid));
      return raw ? sanitizeState(JSON.parse(raw)) : defaultState();
    } catch {
      return defaultState();
    }
  }

  let state = loadState(currentUserId);
  let syncTimer = null;
  let syncMode = 'local';
  const isStaticHost = location.hostname.endsWith('.github.io') || location.protocol === 'file:';

  function setDbBadge(text) {
    const el = document.getElementById('db-sync-pill');
    if (el) el.textContent = text;
  }

  function saveUsersDirectory() {
    localStorage.setItem(USERS_LS_KEY, JSON.stringify(users));
    if (isStaticHost) return;
    fetch('/api/state?key=__users__', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ users })
    }).catch(() => {});
  }

  async function pullUsersDirectory() {
    if (isStaticHost) {
      setDbBadge('本机已保存');
      return;
    }
    try {
      const res = await fetch(`/api/state?key=__users__&t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.ok && json.data && Array.isArray(json.data.users) && json.data.users.length) {
        const prevLen = json.data.users.length;
        users = normalizeUsersList(json.data.users);
        localStorage.setItem(USERS_LS_KEY, JSON.stringify(users));
        if (users.length !== prevLen) saveUsersDirectory();
        if (!users.some((u) => u.id === currentUserId)) {
          currentUserId = users[0].id;
          localStorage.setItem(CUR_UID_LS_KEY, currentUserId);
        }
        applyUserModeUI();
      } else {
        saveUsersDirectory();
      }
    } catch {}
  }

  function saveState() {
    const uid = currentUserId;
    localStorage.setItem(userLsKey(uid), JSON.stringify(state));
    if (isStaticHost) {
      setDbBadge('本机已保存');
      return;
    }
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      fetch(`/api/state?key=${encodeURIComponent(uid)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (res && res.ok) {
            syncMode = res.mode === 'cloud' ? 'cloud' : 'local';
            setDbBadge(syncMode === 'cloud' ? '云端已同步' : '本地JSON已保存');
          }
        })
        .catch(() => setDbBadge('本地缓存'));
    }, 150);
  }

  async function pullRemoteState(showTip = false) {
    if (isStaticHost) {
      setDbBadge('本机已保存');
      if (showTip) showToast('当前为纯静态模式，进度已安全保存在本机');
      return;
    }
    const uid = currentUserId;
    try {
      const res = await fetch(`/api/state?key=${encodeURIComponent(uid)}&t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.ok) {
        syncMode = json.mode === 'cloud' ? 'cloud' : 'local';
        if (json.data) {
          state = sanitizeState(json.data);
          localStorage.setItem(userLsKey(uid), JSON.stringify(state));
          setDbBadge(syncMode === 'cloud' ? '云端已同步' : '本地JSON已同步');
          renderActiveWorkspace();
          if (showTip) showToast(`已同步「${getCurrentUser().name}」最新记录`);
        } else {
          saveState();
          setDbBadge(syncMode === 'cloud' ? '云端已就绪' : '本地JSON已就绪');
        }
      }
    } catch {
      setDbBadge('本地缓存');
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      pullUsersDirectory().then(() => pullRemoteState(false));
    }
  });

  // ================= 工具函数：提示、音效、朗读、撒花 =================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function playDing() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.11, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.25);
      });
    } catch {}
  }

  function speakText(text, rate = 0.9) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function launchConfetti() {
    const colors = ['#057751', '#E87A24', '#3B82F6', '#F59E0B', '#EC4899'];
    const cx = window.innerWidth / 2;
    const cy = Math.min(window.innerHeight * 0.36, 280);
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 120;
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      el.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist + 60)}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1050);
    }
  }

  function normalizeText(str) {
    return str.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
  }

  function calcStreak() {
    if (!state.checkins.length) return 0;
    const set = new Set(state.checkins);
    let streak = 0;
    let cursor = todayStr();
    if (!set.has(cursor)) cursor = addDays(cursor, -1);
    while (set.has(cursor)) {
      streak++;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  function addXP(amount) {
    state.xp = (state.xp || 0) + amount;
    saveState();
  }

  // ================= 流程 2 核心：精准区分到期旧词 vs 待学新词 =================
  function getDueOldWords() {
    const today = todayStr();
    const list = [];
    DATA.words.forEach((w) => {
      const prog = state.wordProgress[w.id];
      if (prog && prog.nextReview <= today) {
        list.push({
          ...w,
          isWrong: (prog.wrongCount || 0) > 0,
          stage: prog.stage || 0,
          nextReview: prog.nextReview
        });
      }
    });
    list.sort((a, b) => (b.isWrong ? 1 : 0) - (a.isWrong ? 1 : 0));
    return list;
  }

  function getNewWords() {
    return DATA.words.filter((w) => !state.wordProgress[w.id]);
  }

  // ================= 流程 1 核心：今天学什么（真实进度动态推荐） =================
  function getTodayRecommendation() {
    const t = state.todayStats;
    const wTarget = 5;
    const qTarget = 2;
    const sTarget = 2;
    const wRem = Math.max(0, wTarget - (t.wordsDone || 0));
    const qRem = Math.max(0, qTarget - (t.quizDone || 0));
    const sRem = Math.max(0, sTarget - (t.speakDone || 0));
    const doneCount = (wRem === 0 ? 1 : 0) + (qRem === 0 ? 1 : 0) + (sRem === 0 ? 1 : 0);

    if (wRem > 0) {
      return {
        doneCount,
        progressText: `今日练习 · 已完成 ${doneCount}/3 项`,
        heading: `还差 ${wRem} 个单词`,
        ctaLabel: '开始练习',
        action: () => {
          const dueOld = getDueOldWords();
          const newW = getNewWords();
          wordFilter = dueOld.length ? 'due' : (newW.length ? 'new' : 'all');
          wordMode = 'flashcard';
          wordIndex = 0;
          openAdultMainTab('practice', 'words');
        }
      };
    }
    if (qRem > 0) {
      return {
        doneCount,
        progressText: `今日练习 · 已完成 ${doneCount}/3 项`,
        heading: `还差 ${qRem} 道语法题`,
        ctaLabel: '开始练习',
        action: () => openAdultMainTab('practice', 'grammar')
      };
    }
    if (sRem > 0) {
      return {
        doneCount,
        progressText: `今日练习 · 已完成 ${doneCount}/3 项`,
        heading: `还差 ${sRem} 轮开口练习`,
        ctaLabel: '开始练习',
        action: () => openAdultMainTab('practice', 'reflex')
      };
    }
    return {
      doneCount: 3,
      progressText: '今日练习 · 已完成 3/3 项',
      heading: '今日目标已完成',
      ctaLabel: '自由练习',
      action: () => openAdultMainTab('practice', 'words')
    };
  }

  let currentTodayAction = null;

  function renderTodayHome() {
    const rec = getTodayRecommendation();
    currentTodayAction = rec.action;
    document.getElementById('today-progress-line').textContent = rec.progressText;
    document.getElementById('today-task-heading').textContent = rec.heading;
    document.getElementById('btn-today-cta').textContent = rec.ctaLabel;

    // 精确复习统计（到期旧词 vs 待学新词）
    const dueOld = getDueOldWords();
    const newW = getNewWords();
    const summaryEl = document.getElementById('review-queue-summary');
    const previewEl = document.getElementById('review-preview-list');
    const btnDue = document.getElementById('btn-review-due');
    const btnNew = document.getElementById('btn-review-new');

    if (dueOld.length > 0 && newW.length > 0) {
      summaryEl.textContent = `到期旧词 ${dueOld.length} · 待学新词 ${newW.length}`;
      summaryEl.className = 'tag-pill warn';
      btnDue.style.display = 'inline-flex';
      btnDue.textContent = `复习到期旧词 (${dueOld.length})`;
      btnNew.style.display = 'inline-flex';
      btnNew.textContent = `学习待学新词 (${newW.length})`;
      previewEl.innerHTML = dueOld.slice(0, 3).map((w) => `
        <div class="sentence-row" style="padding:9px 12px; display:flex; justify-content:space-between; align-items:center;">
          <span><strong>${w.word}</strong> <span class="text-muted">${w.meaning}</span></span>
          <span class="tag-pill warn">${w.isWrong ? '易错旧词' : '到期旧词'}</span>
        </div>
      `).join('');
    } else if (dueOld.length === 0 && newW.length > 0) {
      summaryEl.textContent = `暂无到期旧词 · 待学新词 ${newW.length}`;
      summaryEl.className = 'tag-pill ok';
      btnDue.style.display = 'none';
      btnNew.style.display = 'inline-flex';
      btnNew.textContent = `学习待学新词 (${newW.length})`;
      previewEl.innerHTML = `<div class="text-muted">目前没有到期旧词，可直接开始学习新词（共 ${newW.length} 个）。</div>`;
    } else if (dueOld.length > 0 && newW.length === 0) {
      summaryEl.textContent = `到期旧词 ${dueOld.length} · 暂无新词`;
      summaryEl.className = 'tag-pill warn';
      btnDue.style.display = 'inline-flex';
      btnDue.textContent = `复习到期旧词 (${dueOld.length})`;
      btnNew.style.display = 'none';
      previewEl.innerHTML = dueOld.slice(0, 3).map((w) => `
        <div class="sentence-row" style="padding:9px 12px; display:flex; justify-content:space-between; align-items:center;">
          <span><strong>${w.word}</strong> <span class="text-muted">${w.meaning}</span></span>
          <span class="tag-pill warn">到期旧词</span>
        </div>
      `).join('');
    } else {
      summaryEl.textContent = '今日暂无待复习词';
      summaryEl.className = 'tag-pill ok';
      btnDue.style.display = 'none';
      btnNew.style.display = 'none';
      previewEl.innerHTML = `<div class="text-muted">所有单词均已学完且未到复习日期，可随时点击「查看全部单词」自由回看。</div>`;
    }

    // 成员问候与打卡记录
    const user = getCurrentUser();
    const t = state.todayStats;
    document.getElementById('member-greeting-title').textContent = `${user.name} · 今日记录`;
    document.getElementById('home-stats-pill').textContent = `连续 ${calcStreak()} 天 · ${state.xp} 积分`;
    document.getElementById('today-detail-line').textContent = `单词 ${Math.min(t.wordsDone || 0, 5)}/5 · 语法 ${Math.min(t.quizDone || 0, 2)}/2 · 开口 ${Math.min(t.speakDone || 0, 2)}/2`;

    const today = todayStr();
    const checkedToday = state.checkins.includes(today);
    document.getElementById('btn-checkin').textContent = checkedToday ? '今日已打卡' : '今日打卡';

    const weekStrip = document.getElementById('week-strip');
    weekStrip.innerHTML = '';
    for (let i = 6; i >= 0; i--) {
      const dStr = addDays(today, -i);
      const isDone = state.checkins.includes(dStr);
      const box = document.createElement('div');
      box.className = `day-box ${isDone ? 'done' : ''} ${i === 0 ? 'today' : ''}`;
      box.innerHTML = `<div>${dStr.slice(5)}</div><div>${isDone ? '✓' : (i === 0 ? '今' : '·')}</div>`;
      weekStrip.appendChild(box);
    }

    // 提醒状态
    const rTime = document.getElementById('reminder-time');
    if (rTime) rTime.value = state.reminder.time || '20:30';
    const rStatus = document.getElementById('reminder-status');
    if (rStatus) {
      rStatus.textContent = state.reminder.enabled ? `每天 ${state.reminder.time}` : '未开启';
      rStatus.className = `tag-pill ${state.reminder.enabled ? 'ok' : ''}`;
    }
  }

  // ================= 成人顶栏与子模块导航 =================
  let activeMainTab = 'today';
  let activePracticeSub = 'words';

  function openAdultMainTab(mainTab, subTab) {
    activeMainTab = mainTab;
    document.querySelectorAll('#adult-top-nav .top-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-main-tab') === mainTab);
    });
    document.querySelectorAll('#adult-workspace > .panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${mainTab}`);
    });
    stopReflexTimer();
    stopMatchTimer();

    if (mainTab === 'today') {
      renderTodayHome();
    } else if (mainTab === 'practice') {
      openPracticeSub(subTab || activePracticeSub);
    } else if (mainTab === 'stories') {
      initResumeStoryIfNeeded();
      renderArticlePanel();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openPracticeSub(sub) {
    activePracticeSub = sub;
    document.querySelectorAll('#practice-sub-nav .sub-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-sub') === sub);
    });
    document.querySelectorAll('#panel-practice .subpanel').forEach((p) => {
      p.style.display = p.id === `subpanel-${sub}` ? 'block' : 'none';
    });
    stopReflexTimer();
    stopMatchTimer();
    stopActiveRecording(false);

    if (sub === 'words') renderWordPanel();
    else if (sub === 'grammar') renderGrammarPanel();
    else if (sub === 'reflex') renderReflexDrill(false);
    else if (sub === 'sentences') renderSentencePanel();
    else if (sub === 'speak') renderScenario();
  }

  // ================= 2.1 单词模块（闪卡 / 默写 / 消消乐 / 剧情填空 + 2090词书主题与精确队列过滤） =================
  let wordMode = 'flashcard';
  let wordFilter = 'all'; // 'all' | 'due' | 'new'
  let wordTopic = 'all'; // 'all' | 'core' | 'home' | ...
  let wordIndex = 0;
  let matchTimerId = null;
  let matchSeconds = 30;
  let matchScore = 0;
  let matchSelected = null;
  let matchRemainingPairs = 0;
  let storyFillIndex = 0;

  function stopMatchTimer() {
    if (matchTimerId) {
      clearInterval(matchTimerId);
      matchTimerId = null;
    }
  }

  function getActiveWordList() {
    let base = DATA.words;
    if (wordFilter === 'due') base = getDueOldWords();
    else if (wordFilter === 'new') base = getNewWords();
    if (wordTopic && wordTopic !== 'all') {
      base = base.filter((w) => w.topic === wordTopic);
    }
    return base;
  }

  function renderWordbookModal() {
    const listEl = document.getElementById('wordbook-topic-list');
    if (!listEl) return;
    const topics = [{ id: 'all', name: '全部高频词库', count: DATA.words.length }].concat(window.VOCAB_TOPICS || []);
    listEl.innerHTML = topics.map((t) => `
      <button type="button" class="user-item-card ${wordTopic === t.id ? 'current' : ''}" data-wtopic="${t.id}" style="width:100%; text-align:left; padding:10px 12px;">
        <span style="font-weight:700; font-size:14px;">${t.name}</span>
        <span class="tag-pill ${wordTopic === t.id ? 'ok' : ''}">${t.count} 词</span>
      </button>
    `).join('');
    listEl.querySelectorAll('[data-wtopic]').forEach((b) => {
      b.addEventListener('click', () => {
        wordTopic = b.getAttribute('data-wtopic');
        wordIndex = 0;
        document.getElementById('wordbook-modal').classList.remove('open');
        renderWordPanel();
      });
    });
  }

  function renderWordPanel() {
    const dueOld = getDueOldWords();
    const newW = getNewWords();
    document.getElementById('wf-due-cnt').textContent = dueOld.length;
    document.getElementById('wf-new-cnt').textContent = newW.length;

    document.querySelectorAll('[data-wfilter]').forEach((b) => {
      b.classList.toggle('btn-primary', b.getAttribute('data-wfilter') === wordFilter);
    });
    ['flashcard', 'dictation', 'match', 'story'].forEach((m) => {
      document.getElementById(`word-${m}-view`).style.display = wordMode === m ? 'block' : 'none';
      document.getElementById(`mode-${m}`).classList.toggle('btn-primary', wordMode === m);
    });
    if (wordMode !== 'match') stopMatchTimer();

    const list = getActiveWordList();
    const titleMap = { all: '全部词库', due: '到期旧词复习', new: '待学新词学习' };
    const qTitleEl = document.getElementById('word-queue-title');
    if (qTitleEl) qTitleEl.textContent = `${titleMap[wordFilter]} (${list.length})`;

    const wbBtn = document.getElementById('btn-open-wordbook');
    if (wbBtn) {
      const modeNameMap = { flashcard: '闪卡', dictation: '默写', match: '消消乐', story: '填空' };
      const topicObj = (window.VOCAB_TOPICS || []).find((t) => t.id === wordTopic);
      const tLabel = topicObj ? topicObj.name.slice(0, 5) : '2090词';
      wbBtn.textContent = `📚 ${tLabel} · ${modeNameMap[wordMode]} ▾`;
    }

    const assets = getPersonaAssets();
    const personaImg = document.getElementById('word-persona-img');
    if (personaImg) personaImg.src = assets.wordBanner;

    const rateRow = document.getElementById('word-rate-row');
    const rememberPrompt = document.getElementById('word-remember-prompt');
    const progFill = document.getElementById('word-progress-fill');
    if (wordMode === 'flashcard') {
      if (!list.length) {
        document.getElementById('word-stage').textContent = '队列已完成';
        document.getElementById('word-counter').textContent = '0 / 0';
        if (progFill) progFill.style.width = '100%';
        document.getElementById('word-text').textContent = wordFilter === 'due' ? '暂无到期旧词' : '暂无待学新词';
        document.getElementById('word-phonetic').textContent = '当前队列已全部处理完毕，可切换其他分类或返回首页。';
        const propWrap = document.getElementById('word-prop-wrap');
        if (propWrap) propWrap.style.display = 'none';
        document.getElementById('word-detail').style.display = 'none';
        document.getElementById('btn-toggle-meaning').style.display = 'none';
        if (rememberPrompt) rememberPrompt.style.display = 'none';
        rateRow.className = 'flex-row mt-12';
        rateRow.style.justifyContent = 'center';
        rateRow.innerHTML = `
          <button type="button" class="btn btn-primary" id="btn-empty-back-home">返回首页</button>
          <button type="button" class="btn" id="btn-empty-show-all">查看全部词库</button>
        `;
        document.getElementById('btn-empty-back-home').addEventListener('click', () => openAdultMainTab('today'));
        document.getElementById('btn-empty-show-all').addEventListener('click', () => {
          wordFilter = 'all';
          wordIndex = 0;
          renderWordPanel();
        });
        return;
      }

      if (wordIndex >= list.length) wordIndex = 0;
      const item = list[wordIndex];
      const prog = state.wordProgress[item.id];
      const stageEl = document.getElementById('word-stage');
      if (!prog) {
        stageEl.textContent = '待学新词';
        stageEl.className = 'tag-pill ok';
      } else {
        stageEl.textContent = `旧词 · 阶段 ${prog.stage + 1}/${EBBINGHAUS_DAYS.length}`;
        stageEl.className = `tag-pill ${prog.nextReview <= todayStr() ? 'warn' : 'ok'}`;
      }
      document.getElementById('word-counter').textContent = `${wordIndex + 1} / ${list.length}`;
      if (progFill) progFill.style.width = `${Math.max(8, Math.round(((wordIndex + 1) / list.length) * 100))}%`;

      const propWrap = document.getElementById('word-prop-wrap');
      const propImg = document.getElementById('word-prop-img');
      if (propWrap && propImg) {
        propWrap.style.display = 'block';
        propImg.src = item.word.toLowerCase() === 'coffee' ? 'assets/prop-coffee.png' : 'assets/icon-words.png';
        propImg.alt = `${item.word} 配图`;
      }

      document.getElementById('word-text').textContent = item.word;
      document.getElementById('word-phonetic').textContent = item.phonetic ? `${item.phonetic} · ${item.pos}` : `${item.pos}${item.topicName ? ' · ' + item.topicName : ''}`;
      document.getElementById('word-meaning').textContent = item.meaning;
      document.getElementById('word-example').textContent = item.example;
      document.getElementById('word-example-cn').textContent = item.cn;
      document.getElementById('word-tip').textContent = item.tip;
      document.getElementById('word-detail').style.display = 'none';
      const toggleBtn = document.getElementById('btn-toggle-meaning');
      toggleBtn.style.display = 'inline-flex';
      toggleBtn.textContent = '查看释义与例句';

      if (rememberPrompt) rememberPrompt.style.display = 'flex';
      rateRow.className = 'word-rate-grid';
      rateRow.style.justifyContent = '';
      rateRow.innerHTML = `
        <button type="button" class="rate-pill-btn" data-rate="forgot">忘了</button>
        <button type="button" class="rate-pill-btn" data-rate="fuzzy">模糊</button>
        <button type="button" class="rate-pill-btn rate-pill-primary" data-rate="know">牢记</button>
      `;
      rateRow.querySelectorAll('[data-rate]').forEach((b) => {
        b.addEventListener('click', () => rateWord(b.getAttribute('data-rate')));
      });
    } else if (wordMode === 'dictation') {
      const dictList = list.length ? list : DATA.words;
      if (wordIndex >= dictList.length) wordIndex = 0;
      const item = dictList[wordIndex];
      document.getElementById('word-counter').textContent = `${wordIndex + 1} / ${dictList.length}`;
      if (progFill) progFill.style.width = `${Math.max(8, Math.round(((wordIndex + 1) / dictList.length) * 100))}%`;
      document.getElementById('dict-meaning').textContent = `${item.meaning} (${item.pos})`;
      document.getElementById('dict-tip').textContent = item.tip;
      document.getElementById('dict-input').value = '';
      document.getElementById('dict-feedback').textContent = '';
    }
  }

  function rateWord(rate) {
    const list = getActiveWordList();
    if (!list.length) return;
    const item = list[wordIndex];
    const today = todayStr();
    const prev = state.wordProgress[item.id] || { stage: 0, wrongCount: 0, nextReview: today };
    let nextStage = prev.stage;
    let days = 1;
    let wrongCount = prev.wrongCount || 0;

    if (rate === 'forgot') {
      nextStage = 0;
      days = 1;
      wrongCount++;
      if (!state.todayStats.wrongWords.includes(item.word)) state.todayStats.wrongWords.push(item.word);
      showToast(`已加入重点复习：${item.word}`);
    } else if (rate === 'fuzzy') {
      nextStage = Math.max(0, prev.stage);
      days = 2;
      showToast(`2 天后再复习：${item.word}`);
    } else {
      nextStage = Math.min(EBBINGHAUS_DAYS.length - 1, prev.stage + 1);
      days = EBBINGHAUS_DAYS[nextStage];
      addXP(10);
      showToast(`已记住 ${item.word}，${days} 天后复习`);
    }

    state.wordProgress[item.id] = { stage: nextStage, nextReview: addDays(today, days), wrongCount };
    state.todayStats.wordsDone = (state.todayStats.wordsDone || 0) + 1;
    saveState();

    const updatedList = getActiveWordList();
    if (wordFilter === 'all') {
      wordIndex = (wordIndex + 1) % updatedList.length;
    } else if (wordIndex >= updatedList.length) {
      wordIndex = 0;
    }
    renderWordPanel();
    renderTodayHome();
  }

  function checkWordDictation() {
    const list = getActiveWordList().length ? getActiveWordList() : DATA.words;
    const item = list[wordIndex % list.length];
    const val = document.getElementById('dict-input').value.trim().toLowerCase();
    const fb = document.getElementById('dict-feedback');
    if (!val) return;
    if (val === item.word.toLowerCase()) {
      fb.style.color = 'var(--nori)';
      fb.textContent = `拼写正确：${item.word}（${item.meaning}） +15 积分`;
      playDing();
      addXP(15);
      state.todayStats.wordsDone = (state.todayStats.wordsDone || 0) + 1;
      saveState();
      renderTodayHome();
    } else {
      fb.style.color = 'var(--danger)';
      fb.textContent = `正确拼写：${item.word}（已加入易错词）`;
      if (!state.todayStats.wrongWords.includes(item.word)) state.todayStats.wrongWords.push(item.word);
      saveState();
    }
  }

  function renderMatchWave() {
    const grid = document.getElementById('match-grid');
    const pool = DATA.words.slice().sort(() => Math.random() - 0.5).slice(0, 5);
    matchRemainingPairs = pool.length;
    matchSelected = null;
    const tiles = [];
    pool.forEach((w) => {
      tiles.push({ id: w.id, side: 'en', label: w.word });
      tiles.push({ id: w.id, side: 'cn', label: w.meaning });
    });
    tiles.sort(() => Math.random() - 0.5);
    grid.innerHTML = tiles.map((t) => `
      <button type="button" class="match-tile ${t.side === 'en' ? 'en-tile' : ''}" data-mid="${t.id}" data-side="${t.side}">${t.label}</button>
    `).join('');
    grid.querySelectorAll('.match-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (matchSeconds <= 0 || btn.classList.contains('matched')) return;
        const side = btn.getAttribute('data-side');
        const id = btn.getAttribute('data-mid');
        if (side === 'en') speakText(btn.textContent.trim(), 0.92);
        if (!matchSelected) {
          matchSelected = btn;
          btn.classList.add('selected');
          return;
        }
        if (matchSelected === btn) {
          btn.classList.remove('selected');
          matchSelected = null;
          return;
        }
        const prev = matchSelected;
        const prevId = prev.getAttribute('data-mid');
        const prevSide = prev.getAttribute('data-side');
        prev.classList.remove('selected');
        matchSelected = null;
        if (prevId === id && prevSide !== side) {
          prev.classList.add('matched');
          btn.classList.add('matched');
          playDing();
          matchScore += 10;
          matchRemainingPairs--;
          state.todayStats.wordsDone = (state.todayStats.wordsDone || 0) + 1;
          if (matchScore > (state.matchBestScore || 0)) state.matchBestScore = matchScore;
          addXP(5);
          saveState();
          document.getElementById('match-score').textContent = `得分 ${matchScore}`;
          document.getElementById('match-best').textContent = `最高 ${state.matchBestScore || 0}`;
          renderTodayHome();
          if (matchRemainingPairs <= 0 && matchSeconds > 0) {
            setTimeout(() => { if (matchSeconds > 0 && wordMode === 'match') renderMatchWave(); }, 300);
          }
        } else {
          prev.classList.add('shake');
          btn.classList.add('shake');
          setTimeout(() => { prev.classList.remove('shake'); btn.classList.remove('shake'); }, 280);
        }
      });
    });
  }

  function startMatchGame() {
    stopMatchTimer();
    matchSeconds = 30;
    matchScore = 0;
    document.getElementById('match-timer').textContent = '30 秒';
    document.getElementById('match-score').textContent = '得分 0';
    document.getElementById('match-best').textContent = `最高 ${state.matchBestScore || 0}`;
    renderMatchWave();
    matchTimerId = setInterval(() => {
      matchSeconds--;
      document.getElementById('match-timer').textContent = `${matchSeconds} 秒`;
      if (matchSeconds <= 0) {
        stopMatchTimer();
        playDing();
        showToast(`时间到，本局得分 ${matchScore}`);
      }
    }, 1000);
  }

  function renderStoryFill() {
    const drills = DATA.storyFillDrills || [];
    if (!drills.length) return;
    const cur = drills[storyFillIndex % drills.length];
    document.getElementById('story-en').textContent = cur.sentence;
    document.getElementById('story-cn').textContent = cur.cn;
    const fb = document.getElementById('story-feedback');
    fb.textContent = '';
    const optsEl = document.getElementById('story-options');
    optsEl.innerHTML = cur.options.map((o, idx) => `
      <button type="button" class="quiz-opt" data-sopt="${idx}">${String.fromCharCode(65 + idx)}. ${o.word}</button>
    `).join('');
    let solved = false;
    optsEl.querySelectorAll('[data-sopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = cur.options[Number(btn.getAttribute('data-sopt'))];
        if (picked.ok) {
          btn.classList.add('correct');
          fb.style.color = 'var(--nori)';
          fb.textContent = picked.joke;
          const fullSent = cur.sentence.replace('______', cur.answer);
          document.getElementById('story-en').textContent = fullSent;
          if (!solved) {
            solved = true;
            playDing();
            speakText(fullSent, 0.9);
            state.todayStats.wordsDone = (state.todayStats.wordsDone || 0) + 1;
            addXP(15);
            saveState();
            renderTodayHome();
          }
        } else {
          btn.classList.add('wrong');
          fb.style.color = 'var(--danger)';
          fb.textContent = picked.joke;
        }
      });
    });
  }

  // ================= 2.2 语法检测（含 作答 -> 下一题 -> 完成 -> 返回首页 完整闭环） =================
  let quizIndex = 0;
  let quizSessionCount = 0;

  function renderGrammarPanel() {
    renderQuiz();
    const listEl = document.getElementById('grammar-list');
    listEl.innerHTML = DATA.grammarLessons.map((g) => `
      <div class="sentence-row">
        <div class="flex-row" style="justify-content:space-between; margin-bottom:6px;">
          <strong>${g.badge} · ${g.title}</strong>
          <span class="tag-pill">${g.tagline}</span>
        </div>
        <p class="text-muted" style="margin:0 0 8px;">${g.comicSpeech}</p>
        ${g.points.map((p) => `<div style="font-size:13px; margin-bottom:4px;"><strong>${p.label}：</strong>${p.example}</div>`).join('')}
      </div>
    `).join('');
  }

  function renderQuiz() {
    const total = DATA.grammarQuizzes.length;
    const q = DATA.grammarQuizzes[quizIndex % total];
    const isLastInBank = quizIndex === total - 1;
    const assets = getPersonaAssets();

    const gImg = document.getElementById('grammar-persona-img');
    if (gImg) gImg.src = assets.grammarBanner;

    document.getElementById('quiz-score').textContent = `${quizIndex + 1} / ${total}`;
    const qFill = document.getElementById('quiz-progress-fill');
    if (qFill) qFill.style.width = `${Math.max(10, Math.round(((quizIndex + 1) / total) * 100))}%`;

    const box = document.getElementById('quiz-box');
    box.innerHTML = `
      <h3 class="grammar-heading">选出正确的表达</h3>
      <div class="grammar-prompt-strip">
        <span class="burst-ticks" aria-hidden="true"></span>
        <div class="grammar-prompt-pill">${q.question}</div>
        <span class="burst-ticks burst-right" aria-hidden="true"></span>
      </div>
      <div class="grammar-options-list" id="quiz-options">
        ${q.options.map((opt, idx) => `
          <button type="button" class="grammar-opt" data-qidx="${idx}">
            <span class="grammar-radio" aria-hidden="true"></span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="quiz-explain"></div>
      <div id="quiz-action-row" class="mt-12">
        <button type="button" class="cta-primary-pill" id="btn-next-quiz">${isLastInBank ? '完成并返回首页' : '下一题'}</button>
        <div class="flex-row mt-8" style="justify-content:center;">
          <button type="button" class="btn btn-sm" id="btn-finish-quiz">返回首页</button>
          ${isLastInBank ? `<button type="button" class="btn btn-soft btn-sm" id="btn-restart-quiz">再来一轮</button>` : ''}
        </div>
      </div>
    `;

    let answered = false;
    box.querySelectorAll('.grammar-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const picked = Number(btn.getAttribute('data-qidx'));
        const expEl = document.getElementById('quiz-explain');
        const allOpts = box.querySelectorAll('.grammar-opt');
        const isCorrect = picked === q.answer;

        if (isCorrect) {
          btn.classList.add('correct');
          btn.querySelector('.grammar-radio').textContent = '✓';
          playDing();
          addXP(10);
        } else {
          btn.classList.add('wrong');
          btn.querySelector('.grammar-radio').textContent = '✕';
          const rightBtn = allOpts[q.answer];
          if (rightBtn) {
            rightBtn.classList.add('correct');
            rightBtn.querySelector('.grammar-radio').textContent = '✓';
          }
        }

        expEl.innerHTML = `
          <div class="grammar-feedback-card ${isCorrect ? '' : 'is-wrong'}">
            <img src="${assets.praiseImg}" alt="角色反馈" class="grammar-praise-img" />
            <div class="grammar-feedback-divider" aria-hidden="true"></div>
            <div>
              <div class="grammar-feedback-title">${isCorrect ? '答对了！' : '再记一下！'}</div>
              <p class="grammar-feedback-text">${q.explain}</p>
            </div>
          </div>
        `;

        quizSessionCount++;
        state.todayStats.quizDone = (state.todayStats.quizDone || 0) + 1;
        saveState();
        renderTodayHome();
      });
    });

    document.getElementById('btn-next-quiz').addEventListener('click', () => {
      if (isLastInBank) {
        quizIndex = 0;
        openAdultMainTab('today');
      } else {
        quizIndex = (quizIndex + 1) % total;
        renderQuiz();
      }
    });
    document.getElementById('btn-finish-quiz').addEventListener('click', () => {
      openAdultMainTab('today');
    });
    const restartBtn = document.getElementById('btn-restart-quiz');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        quizIndex = 0;
        renderQuiz();
      });
    }
  }

  // ================= 2.3 5秒快速反应 =================
  let reflexIndex = 0;
  let reflexCombo = 0;
  let reflexTimerId = null;
  let reflexAnswered = false;

  function stopReflexTimer() {
    if (reflexTimerId) {
      clearInterval(reflexTimerId);
      reflexTimerId = null;
    }
  }

  function renderReflexDrill(autoSpeak = false) {
    stopReflexTimer();
    reflexAnswered = false;
    const drill = DATA.reflexDrills[reflexIndex % DATA.reflexDrills.length];
    document.getElementById('reflex-combo').textContent = `连对 ${reflexCombo} 题`;
    document.getElementById('reflex-scene-tag').textContent = drill.sceneTag;
    document.getElementById('reflex-prompt-en').textContent = drill.promptEn;
    const cnEl = document.getElementById('reflex-prompt-cn');
    cnEl.textContent = drill.promptCn;
    cnEl.style.display = 'none';
    document.getElementById('reflex-feedback').textContent = '';

    const optsEl = document.getElementById('reflex-options');
    optsEl.innerHTML = drill.options.map((o, idx) => `
      <button type="button" class="quiz-opt" data-ridx="${idx}">${String.fromCharCode(65 + idx)}. ${o.text}</button>
    `).join('');

    optsEl.querySelectorAll('[data-ridx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (reflexAnswered) return;
        reflexAnswered = true;
        stopReflexTimer();
        const chosen = drill.options[Number(btn.getAttribute('data-ridx'))];
        const fb = document.getElementById('reflex-feedback');
        cnEl.style.display = 'block';
        if (chosen.isNative) {
          btn.classList.add('correct');
          reflexCombo++;
          fb.style.color = 'var(--nori)';
          fb.textContent = chosen.why;
          playDing();
          addXP(15);
          speakText(chosen.text, 0.95);
        } else {
          btn.classList.add('wrong');
          const rightIdx = drill.options.findIndex((x) => x.isNative);
          optsEl.querySelectorAll('[data-ridx]')[rightIdx].classList.add('correct');
          reflexCombo = 0;
          fb.style.color = 'var(--danger)';
          fb.textContent = chosen.why;
        }
        document.getElementById('reflex-combo').textContent = `连对 ${reflexCombo} 题`;
        state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
        saveState();
        renderTodayHome();
      });
    });

    const bar = document.getElementById('reflex-timer-bar');
    let remainMs = 5000;
    bar.style.width = '100%';
    reflexTimerId = setInterval(() => {
      remainMs -= 100;
      bar.style.width = `${Math.max(0, (remainMs / 5000) * 100)}%`;
      if (remainMs <= 0) {
        stopReflexTimer();
        if (!reflexAnswered) {
          document.getElementById('reflex-feedback').style.color = 'var(--danger)';
          document.getElementById('reflex-feedback').textContent = '超过 5 秒啦，凭第一反应选一个吧！';
        }
      }
    }, 100);

    if (autoSpeak) speakText(drill.promptEn, 0.95);
  }

  // ================= 2.4 常用句子与默写 =================
  let sentDictIndex = 0;

  function renderSentencePanel() {
    const cur = DATA.sentences[sentDictIndex % DATA.sentences.length];
    document.getElementById('sent-dict-cn').textContent = `请默写：${cur.cn}`;
    document.getElementById('sent-dict-hint').textContent = `句型：${cur.pattern}（${cur.note}）`;
    document.getElementById('sent-dict-input').value = '';
    document.getElementById('sent-dict-feedback').textContent = '';

    const listEl = document.getElementById('sentence-list');
    listEl.innerHTML = DATA.sentences.map((s) => `
      <div class="sentence-row">
        <div class="flex-row" style="justify-content:space-between;">
          <strong style="font-size:16px;">${s.en}</strong>
          <div class="flex-row" style="gap:6px;">
            <button type="button" class="btn btn-sm" data-speak-sent="${s.en.replace(/"/g, '&quot;')}">朗读</button>
            <button type="button" class="btn btn-soft btn-sm" data-shadow-en="${s.en.replace(/"/g, '&quot;')}" data-shadow-cn="${(s.cn || '').replace(/"/g, '&quot;')}">🎙️ 跟读</button>
          </div>
        </div>
        <div class="text-muted" style="margin:4px 0 6px;">${s.cn}</div>
        <span class="tag-pill">${s.scene}</span>
        <span class="text-muted">${s.pattern}</span>
      </div>
    `).join('');
    listEl.querySelectorAll('[data-speak-sent]').forEach((b) => {
      b.addEventListener('click', () => speakText(b.getAttribute('data-speak-sent'), 0.88));
    });
    listEl.querySelectorAll('[data-shadow-en]').forEach((b) => {
      b.addEventListener('click', () => openShadowRecorder(b.getAttribute('data-shadow-en'), b.getAttribute('data-shadow-cn')));
    });
  }

  function checkSentenceDictation() {
    const cur = DATA.sentences[sentDictIndex % DATA.sentences.length];
    const input = normalizeText(document.getElementById('sent-dict-input').value);
    const fb = document.getElementById('sent-dict-feedback');
    if (!input) return;
    if (input === normalizeText(cur.en)) {
      fb.style.color = 'var(--nori)';
      fb.textContent = `完全正确：${cur.en} (+20 积分)`;
      playDing();
      addXP(20);
    } else {
      fb.style.color = 'var(--danger)';
      fb.textContent = `参考答案：${cur.en}`;
    }
  }

  // ================= 2.5 开口陪练（示范跟读 + 真实录音生命周期 + 情景对话） =================
  let scenarioIndex = 0;
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];
  let recordedAudioUrl = '';
  let recTimerId = null;
  let recElapsedSec = 0;
  let isRecordingNow = false;

  function formatMMSS(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function resetRecordingUI(msg = '') {
    const card = document.getElementById('rec-status-card');
    const stateText = document.getElementById('rec-state-text');
    const timerEl = document.getElementById('rec-timer');
    const toggleBtn = document.getElementById('btn-rec-toggle');
    const extraEl = document.getElementById('rec-extra-actions');
    const hintEl = document.getElementById('rec-hint-msg');
    if (!card) return;
    card.classList.remove('recording', 'done', 'error');
    if (stateText) stateText.textContent = '准备录音';
    if (timerEl) timerEl.textContent = '00:00';
    if (toggleBtn) toggleBtn.textContent = '开始录音';
    if (extraEl) extraEl.style.display = 'none';
    if (hintEl) hintEl.textContent = msg;
  }

  function stopActiveRecording(countProgress = true) {
    if (recTimerId) {
      clearInterval(recTimerId);
      recTimerId = null;
    }
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch {}
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((tr) => tr.stop());
      mediaStream = null;
    }
    const wasRecording = isRecordingNow;
    isRecordingNow = false;
    if (wasRecording && countProgress) {
      const card = document.getElementById('rec-status-card');
      const stateText = document.getElementById('rec-state-text');
      const toggleBtn = document.getElementById('btn-rec-toggle');
      const extraEl = document.getElementById('rec-extra-actions');
      const hintEl = document.getElementById('rec-hint-msg');
      if (card) {
        card.classList.remove('recording', 'error');
        card.classList.add('done');
      }
      if (stateText) stateText.textContent = '录音完成';
      if (toggleBtn) toggleBtn.textContent = '重新录音';
      if (extraEl) extraEl.style.display = 'flex';
      if (hintEl) hintEl.textContent = '可以点「回放录音」听听自己的发音，或直接进入下一句。';

      state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
      addXP(15);
      playDing();
      saveState();
      renderTodayHome();
      showToast('本次跟读录音已保存 (+15 积分)');
    } else if (!countProgress) {
      resetRecordingUI('');
    }
  }

  async function toggleRealRecording() {
    if (isRecordingNow) {
      stopActiveRecording(true);
      return;
    }

    const card = document.getElementById('rec-status-card');
    const stateText = document.getElementById('rec-state-text');
    const timerEl = document.getElementById('rec-timer');
    const toggleBtn = document.getElementById('btn-rec-toggle');
    const extraEl = document.getElementById('rec-extra-actions');
    const hintEl = document.getElementById('rec-hint-msg');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (card) { card.classList.remove('recording', 'done'); card.classList.add('error'); }
      if (stateText) stateText.textContent = '设备不支持录音';
      if (hintEl) hintEl.textContent = '当前浏览器不支持 MediaRecorder 录音，请点「听示范」跟读或在下方用文字/提示句练习。';
      showToast('当前环境不支持浏览器录音');
      return;
    }

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
        recordedAudioUrl = '';
      }
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        if (recordedChunks.length) {
          const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          recordedAudioUrl = URL.createObjectURL(blob);
        }
      };
      mediaRecorder.start();
      isRecordingNow = true;
      recElapsedSec = 0;

      if (card) { card.classList.remove('done', 'error'); card.classList.add('recording'); }
      if (stateText) stateText.textContent = '正在录音';
      if (timerEl) timerEl.textContent = '00:00';
      if (toggleBtn) toggleBtn.textContent = '停止录音';
      if (extraEl) extraEl.style.display = 'none';
      if (hintEl) hintEl.textContent = '';

      recTimerId = setInterval(() => {
        recElapsedSec++;
        if (timerEl) timerEl.textContent = formatMMSS(recElapsedSec);
      }, 1000);
    } catch (err) {
      if (card) { card.classList.remove('recording', 'done'); card.classList.add('error'); }
      if (stateText) stateText.textContent = '未获得麦克风权限';
      if (toggleBtn) toggleBtn.textContent = '重新尝试录音';
      if (hintEl) hintEl.textContent = '请允许浏览器访问麦克风，或先点「听示范」跟读、使用下方提示句完成练习。';
      showToast('未获得麦克风权限');
    }
  }

  let scenarioTurnIdx = 0;

  function getAllScenarios() {
    const usList = Array.isArray(window.US_TRAVEL_SCENARIOS) ? window.US_TRAVEL_SCENARIOS : [];
    const baseList = Array.isArray(DATA.roleplayScenarios) ? DATA.roleplayScenarios : [];
    return [...usList, ...baseList];
  }

  function renderScenarioTurnOptions(sc) {
    const hintsEl = document.getElementById('hint-chips');
    const noteEl = document.getElementById('scenario-turn-note');
    const badgeEl = document.getElementById('scenario-turn-badge');
    const enEl = document.getElementById('speak-target-en');
    const cnEl = document.getElementById('speak-target-cn');

    if (Array.isArray(sc.turns) && sc.turns.length) {
      const totalTurns = sc.turns.length;
      if (scenarioTurnIdx >= totalTurns) {
        if (badgeEl) badgeEl.textContent = `已完成全部 ${totalTurns} 轮实战 ✓`;
        if (noteEl) noteEl.textContent = '🎉 本场景全部问答通关！可以点「重演本场」再练，或切到下一场景。';
        hintsEl.innerHTML = `
          <div class="flex-row">
            <button type="button" class="btn btn-primary btn-sm" id="btn-sc-next-scene">进入下一场景 →</button>
            <button type="button" class="btn btn-soft btn-sm" id="btn-sc-replay">再演一遍</button>
          </div>
        `;
        const nextBtn = document.getElementById('btn-sc-next-scene');
        if (nextBtn) nextBtn.addEventListener('click', () => { scenarioIndex = (scenarioIndex + 1) % getAllScenarios().length; renderScenario(); });
        const replayBtn = document.getElementById('btn-sc-replay');
        if (replayBtn) replayBtn.addEventListener('click', () => renderScenario());
        return;
      }

      const curTurn = sc.turns[scenarioTurnIdx];
      if (badgeEl) badgeEl.textContent = `第 ${scenarioTurnIdx + 1} / ${totalTurns} 轮 · 点击地道回答或自己输入`;
      if (noteEl) noteEl.textContent = curTurn.note || '';
      if (curTurn.options && curTurn.options[0]) {
        if (enEl) enEl.textContent = curTurn.options[0].en;
        if (cnEl) cnEl.textContent = `推荐回答：${curTurn.options[0].cn}`;
      }
      hintsEl.innerHTML = (curTurn.options || []).map((opt, idx) => `
        <button type="button" class="hint-chip" data-hint="${opt.en.replace(/"/g, '&quot;')}">
          <span>${idx + 1}. ${opt.en}</span>
          <span class="hint-chip-cn">${opt.cn}</span>
        </button>
      `).join('');
    } else {
      if (badgeEl) badgeEl.textContent = '自由情景问答';
      if (noteEl) noteEl.textContent = '';
      if (enEl) enEl.textContent = sc.botFirst;
      if (cnEl) cnEl.textContent = sc.botFirstCn || '';
      hintsEl.innerHTML = (sc.hints || []).map((h) => `<button type="button" class="hint-chip" data-hint="${h.replace(/"/g, '&quot;')}">${h}</button>`).join('');
    }

    hintsEl.querySelectorAll('[data-hint]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const txt = chip.getAttribute('data-hint');
        speakText(txt, 0.9);
        handleUserSpeak(txt);
      });
    });
  }

  function renderScenario() {
    stopActiveRecording(false);
    const allSc = getAllScenarios();
    const total = allSc.length;
    if (!total) return;
    const sc = allSc[scenarioIndex % total];
    scenarioTurnIdx = 0;
    const assets = getPersonaAssets();

    const spImg = document.getElementById('speak-persona-img');
    if (spImg) spImg.src = assets.speakBanner;

    const spCounter = document.getElementById('speak-counter');
    if (spCounter) spCounter.textContent = `${(scenarioIndex % total) + 1} / ${total}`;
    const spFill = document.getElementById('speak-progress-fill');
    if (spFill) spFill.style.width = `${Math.max(10, Math.round((((scenarioIndex % total) + 1) / total) * 100))}%`;

    const titleEl = document.getElementById('speak-scene-title');
    if (titleEl) titleEl.textContent = sc.title;

    const tipEl = document.getElementById('scenario-culture-tip');
    if (tipEl) {
      tipEl.textContent = sc.tip ? `💡 场景要点：${sc.tip}` : '';
      tipEl.style.display = sc.tip ? 'block' : 'none';
    }

    const tabs = document.getElementById('scenario-tabs');
    tabs.innerHTML = allSc.map((item, idx) => `
      <button type="button" class="sub-nav-btn ${idx === (scenarioIndex % total) ? 'active' : ''}" data-sc="${idx}">${item.title}</button>
    `).join('');
    tabs.querySelectorAll('[data-sc]').forEach((b) => {
      b.addEventListener('click', () => {
        scenarioIndex = Number(b.getAttribute('data-sc'));
        renderScenario();
      });
    });

    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML = '';
    if (Array.isArray(sc.turns) && sc.turns.length) {
      appendChatMsg('bot', sc.turns[0].bot, sc.turns[0].botCn);
    } else {
      appendChatMsg('bot', sc.botFirst, sc.botFirstCn);
    }
    renderScenarioTurnOptions(sc);
  }

  function appendChatMsg(role, en, cn) {
    const chatBox = document.getElementById('chat-box');
    const div = document.createElement('div');
    div.className = `msg ${role}`;
    const escEn = en.replace(/"/g, '&quot;');
    const escCn = (cn || '').replace(/"/g, '&quot;');
    div.innerHTML = `
      <div>${en}</div>
      ${cn ? `<span class="msg-cn">${cn}</span>` : ''}
      <div class="flex-row" style="gap:6px; margin-top:6px;">
        <button type="button" class="btn btn-sm" style="padding:2px 8px; min-height:26px; font-size:12px;" data-say="${escEn}">🔊 听</button>
        <button type="button" class="btn btn-soft btn-sm" style="padding:2px 8px; min-height:26px; font-size:12px;" data-chat-shadow-en="${escEn}" data-chat-shadow-cn="${escCn}">🎙️ 跟读</button>
      </div>
    `;
    chatBox.appendChild(div);
    const sayBtn = div.querySelector('[data-say]');
    if (sayBtn) sayBtn.addEventListener('click', () => speakText(sayBtn.getAttribute('data-say'), 0.88));
    const shBtn = div.querySelector('[data-chat-shadow-en]');
    if (shBtn) shBtn.addEventListener('click', () => openShadowRecorder(shBtn.getAttribute('data-chat-shadow-en'), shBtn.getAttribute('data-chat-shadow-cn')));
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function handleUserSpeak(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChatMsg('user', clean, '');
    document.getElementById('chat-input').value = '';
    const allSc = getAllScenarios();
    const sc = allSc[scenarioIndex % allSc.length];

    if (Array.isArray(sc.turns) && sc.turns.length) {
      scenarioTurnIdx++;
      state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
      addXP(10);
      if (scenarioTurnIdx < sc.turns.length) {
        const nextTurn = sc.turns[scenarioTurnIdx];
        setTimeout(() => {
          appendChatMsg('bot', nextTurn.bot, nextTurn.botCn);
          speakText(nextTurn.bot, 0.88);
          renderScenarioTurnOptions(sc);
        }, 320);
      } else {
        playDing();
        launchConfetti();
        addXP(20);
        showToast(`🎉 通关「${sc.title}」+30 积分`);
        renderScenarioTurnOptions(sc);
      }
      saveState();
      renderTodayHome();
      return;
    }

    const lower = clean.toLowerCase();
    let reply = (sc.replies || []).find((r) => r.match.some((k) => lower.includes(k)));
    if (!reply) {
      reply = {
        en: 'Nice try! Could you tell me a little more in simple English?',
        cn: '说得不错！试着用简单英文再多聊一句。'
      };
    }
    setTimeout(() => {
      appendChatMsg('bot', reply.en, reply.cn);
      speakText(reply.en, 0.88);
    }, 300);
    state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
    addXP(15);
    saveState();
    renderTodayHome();
  }

  function startMicRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusEl = document.getElementById('mic-status');
    if (!SR) {
      statusEl.textContent = '当前浏览器不支持语音识别，请使用 Chrome/Edge 或直接点击提示句练习。';
      showToast('当前浏览器不支持语音识别');
      return;
    }
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    statusEl.textContent = '正在听你说话，请说一句英文...';
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      statusEl.textContent = `已识别：${transcript}`;
      handleUserSpeak(transcript);
    };
    rec.onerror = (e) => {
      statusEl.textContent = `未能识别语音（${e.error}），请检查麦克风权限。`;
    };
    rec.start();
  }

  // ================= 流程 3 核心：故事断点续学 + 「选篇」抽屉 =================
  let articleWeekFilter = 1;
  let articleIdSelected = '';
  let articleStep = 'study';
  let articleParagraphIdx = 0;
  let articleShowAllParas = false;
  let showCn = true;
  let showSkeleton = true;

  const getBuiltinArticles = () => (Array.isArray(window.STORIES_30) && window.STORIES_30.length ? window.STORIES_30 : DATA.articles);
  const getAllArticles = () => [...getBuiltinArticles(), ...(state.customArticles || [])];

  function resolveResumeArticle() {
    const all = getAllArticles();
    if (!all.length) return null;
    // 1. 优先恢复上次未完成的篇目
    if (state.lastArticleId && !state.articlesDone.includes(state.lastArticleId)) {
      const found = all.find((a) => a.id === state.lastArticleId);
      if (found) return found;
    }
    // 2. 上次已完成或首次进入：推荐第一篇未完成篇目（首次即第一篇）
    const nextUnread = all.find((a) => !state.articlesDone.includes(a.id));
    if (nextUnread) return nextUnread;
    // 3. 全部完成时：回到上次篇目或第一篇供回看
    return all.find((a) => a.id === state.lastArticleId) || all[0];
  }

  function initResumeStoryIfNeeded() {
    const all = getAllArticles();
    if (!articleIdSelected || !all.some((a) => a.id === articleIdSelected)) {
      const target = resolveResumeArticle();
      if (target) {
        articleIdSelected = target.id;
        articleStep = (state.lastArticleId === target.id && state.lastArticleStep) ? state.lastArticleStep : 'study';
        articleWeekFilter = target.isCustom ? 'custom' : (target.week || 1);
      }
    }
  }

  function renderArticlePanel() {
    const all = getAllArticles();
    const doneCount = all.filter((a) => state.articlesDone.includes(a.id)).length;
    document.getElementById('article-progress-badge').textContent = `已完成 ${doneCount} / ${all.length}`;

    initResumeStoryIfNeeded();
    const art = all.find((a) => a.id === articleIdSelected) || all[0];
    if (!art) return;

    // 持久化当前在学篇目与步骤（断点续学）
    if (state.lastArticleId !== art.id || state.lastArticleStep !== articleStep) {
      state.lastArticleId = art.id;
      state.lastArticleStep = articleStep;
      saveState();
    }

    const fullText = art.paragraphs.map((p) => p.en).join(' ');
    const isDone = state.articlesDone.includes(art.id);
    const isCustom = Boolean(art.isCustom);
    const assets = getPersonaAssets();
    const content = document.getElementById('article-content');

    const artOrder = all.findIndex((a) => a.id === art.id);
    const dayPill = document.getElementById('story-day-pill');
    if (dayPill) dayPill.textContent = isCustom ? '自定义' : `Day ${artOrder + 1}`;

    if (articleParagraphIdx >= art.paragraphs.length) articleParagraphIdx = 0;

    // 步骤/段落进度圆点（按 03-故事-妈妈.png 风格）
    const dotsEl = document.getElementById('story-step-dots');
    if (dotsEl) {
      const dotCount = Math.min(Math.max(art.paragraphs.length, 3), 5);
      const activeDot = Math.min(dotCount - 1, Math.floor((articleParagraphIdx / Math.max(1, art.paragraphs.length - 1)) * (dotCount - 1)));
      let dotsHtml = '';
      for (let i = 0; i < dotCount; i++) {
        const cls = i < activeDot ? 'done' : (i === activeDot ? 'active' : '');
        dotsHtml += `<span class="story-dot ${cls}"></span>`;
        if (i < dotCount - 1) {
          dotsHtml += `<span class="story-dot-line ${i < activeDot ? 'done' : ''}"></span>`;
        }
      }
      dotsEl.innerHTML = dotsHtml;
    }

    const stepBar = `
      <div class="flex-row mb-12" style="justify-content:center;">
        <button type="button" class="btn btn-sm ${articleStep === 'blind' ? 'btn-primary' : ''}" data-astep="blind">1. 听一遍</button>
        <button type="button" class="btn btn-sm ${articleStep === 'study' ? 'btn-primary' : ''}" data-astep="study">2. 精读</button>
        <button type="button" class="btn btn-sm ${articleStep === 'shadow' ? 'btn-primary' : ''}" data-astep="shadow">3. 跟读</button>
        <button type="button" class="btn btn-sm ${articleStep === 'retell' ? 'btn-primary' : ''}" data-astep="retell">4. 复述</button>
        ${isCustom ? `<button type="button" class="btn btn-danger btn-sm" id="btn-del-custom-art">删除</button>` : ''}
      </div>
    `;

    let bodyHtml = '';
    if (articleStep === 'blind') {
      bodyHtml = `
        <div class="story-paper-card" style="text-align:center;">
          <h3 style="margin:4px 0 8px;">不看文字，先听一遍</h3>
          <p class="text-muted" style="margin:0 0 14px;">先听懂大意，再切到「精读」逐段核对。</p>
          <div class="story-audio-grid">
            <button type="button" class="story-audio-pill" id="btn-blind-normal">▶ 原速听全文</button>
            <button type="button" class="story-audio-pill" id="btn-blind-slow">🐢 慢速听全文</button>
          </div>
          <button type="button" class="cta-primary-pill mt-16" id="btn-go-study">开始逐段精读</button>
        </div>
      `;
    } else if (articleStep === 'retell') {
      const hints = (art.retellHints || []).map((h, i) => `<div class="story-grammar-note" style="margin-bottom:6px;">提示 ${i + 1}：${h}</div>`).join('<br/>');
      bodyHtml = `
        <div class="story-paper-card">
          <h3 style="margin:0 0 8px;">合上原文，用自己的话讲一遍</h3>
          <div class="mb-12">${hints || '<div class="text-muted">用 2~3 句简单英文把故事讲出来即可。</div>'}</div>
          <textarea id="retell-input" class="input-field" rows="3" style="max-width:100%;" placeholder="打字复述，或口头说完直接点击完成..."></textarea>
          <button type="button" class="cta-primary-pill mt-12" id="btn-retell-done">${isDone ? '再次完成 (+10 积分)' : '完成本篇 (+25 积分)'}</button>
          <div class="flex-row mt-8" style="justify-content:center;">
            <button type="button" class="btn btn-sm" id="btn-retell-peek">回到正文</button>
          </div>
        </div>
      `;
    } else {
      const isShadow = articleStep === 'shadow';
      const totalParas = art.paragraphs.length;
      const curPara = art.paragraphs[articleParagraphIdx] || art.paragraphs[0];
      const isLastPara = articleParagraphIdx >= totalParas - 1;

      if (!articleShowAllParas) {
        bodyHtml = `
          ${isShadow ? `<div class="meaning-box mb-12" style="font-size:14px; text-align:center;">先点「慢速朗读」跟读两遍，再点「原速朗读」跟读一遍。</div>` : ''}
          <div class="story-paper-card">
            <div class="flex-row" style="justify-content:space-between; margin-bottom:10px;">
              <span class="tag-pill">第 ${articleParagraphIdx + 1} / ${totalParas} 段</span>
              <button type="button" class="btn btn-sm" id="btn-toggle-all-paras">展开全部段落</button>
            </div>
            <p class="story-paper-en">${curPara.en}</p>
            ${showCn && curPara.cn ? `<p class="story-paper-cn">${curPara.cn}</p>` : ''}
            ${showSkeleton && curPara.skeleton ? `<div class="mb-12"><span class="story-grammar-note">${curPara.skeleton}</span></div>` : ''}
            <div class="story-audio-grid">
              <button type="button" class="story-audio-pill" data-read-p="${articleParagraphIdx}" data-rate="0.95">▶ 原速朗读</button>
              <button type="button" class="story-audio-pill" data-read-p="${articleParagraphIdx}" data-rate="0.72">🐢 慢速朗读</button>
            </div>
            <div class="mt-8" style="text-align:center;">
              <button type="button" class="btn btn-soft btn-sm" data-shadow-p="${articleParagraphIdx}" style="width:100%;">🎙️ 录音跟读这一段（可回放对比）</button>
            </div>
          </div>
          <button type="button" class="cta-primary-pill" id="btn-story-next-para">${isLastPara ? (isDone ? '读下一篇故事' : '完成本篇') : '下一段'}</button>
          <div class="flex-row mt-12" style="justify-content:center;">
            ${articleParagraphIdx > 0 ? `<button type="button" class="btn btn-sm" id="btn-story-prev-para">上一段</button>` : ''}
            <button type="button" class="btn btn-sm" id="btn-read-full-art">▶ 朗读全文</button>
            <button type="button" class="btn btn-sm" id="btn-read-slow-art">🐢 慢速全文</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="flex-row mb-12" style="justify-content:space-between;">
            <span class="tag-pill">全文共 ${totalParas} 段</span>
            <button type="button" class="btn btn-soft btn-sm" id="btn-toggle-all-paras">切回逐段精读</button>
          </div>
          ${art.paragraphs.map((p, i) => `
            <div class="story-paper-card" style="padding:18px 16px;">
              <p class="story-paper-en" style="font-size:19px;">${p.en}</p>
              ${showCn && p.cn ? `<p class="story-paper-cn" style="font-size:15px; margin-bottom:10px;">${p.cn}</p>` : ''}
              ${showSkeleton && p.skeleton ? `<div class="mb-12"><span class="story-grammar-note">${p.skeleton}</span></div>` : ''}
              <div class="story-audio-grid">
                <button type="button" class="story-audio-pill" data-read-p="${i}" data-rate="0.95">▶ 原速朗读</button>
                <button type="button" class="story-audio-pill" data-read-p="${i}" data-rate="0.72">🐢 慢速朗读</button>
              </div>
            </div>
          `).join('')}
          <button type="button" class="cta-primary-pill" id="btn-story-mark-done">${isDone ? '已完成本篇 · 读下一篇' : '学完本篇，标记完成'}</button>
          <div class="flex-row mt-12" style="justify-content:center;">
            <button type="button" class="btn btn-sm" id="btn-read-full-art">▶ 朗读全文</button>
            <button type="button" class="btn btn-sm" id="btn-read-slow-art">🐢 慢速全文</button>
          </div>
        `;
      }
    }

    content.innerHTML = `
      <div class="story-banner-frame">
        <img src="${assets.storyBanner}" alt="故事精读插画" class="story-banner-img" id="story-persona-img" />
      </div>
      <div class="story-title-ribbon-wrap">
        <div class="story-title-ribbon">
          <span class="burst-ticks" aria-hidden="true"></span>
          <span class="story-cn-ribbon">${art.cnTitle}</span>
          <span class="burst-ticks burst-right" aria-hidden="true"></span>
        </div>
        <div class="story-en-subtitle">${art.title}</div>
        <svg class="hand-underline hand-underline-orange" viewBox="0 0 180 12" fill="none" aria-hidden="true">
          <path d="M12 8C54 4.2 126 3.8 168 6.8" stroke="#E87A24" stroke-width="5" stroke-linecap="round" />
        </svg>
      </div>
      ${stepBar}
      ${bodyHtml}
    `;

    content.querySelectorAll('[data-astep]').forEach((b) => {
      b.addEventListener('click', () => {
        articleStep = b.getAttribute('data-astep');
        renderArticlePanel();
      });
    });

    const delBtn = document.getElementById('btn-del-custom-art');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        if (confirm(`确定删除《${art.cnTitle}》吗？`)) {
          state.customArticles = state.customArticles.filter((x) => x.id !== art.id);
          articleIdSelected = '';
          articleParagraphIdx = 0;
          saveState();
          renderArticlePanel();
          showToast('已删除自定义文章');
        }
      });
    }

    const slowFullBtn = document.getElementById('btn-read-slow-art');
    if (slowFullBtn) slowFullBtn.addEventListener('click', () => speakText(fullText, 0.75));
    const normFullBtn = document.getElementById('btn-read-full-art');
    if (normFullBtn) normFullBtn.addEventListener('click', () => speakText(fullText, 0.95));

    const blindSlow = document.getElementById('btn-blind-slow');
    if (blindSlow) blindSlow.addEventListener('click', () => speakText(fullText, 0.75));
    const blindNorm = document.getElementById('btn-blind-normal');
    if (blindNorm) blindNorm.addEventListener('click', () => speakText(fullText, 0.95));
    const goStudy = document.getElementById('btn-go-study');
    if (goStudy) goStudy.addEventListener('click', () => { articleStep = 'study'; renderArticlePanel(); });

    const toggleParasBtn = document.getElementById('btn-toggle-all-paras');
    if (toggleParasBtn) {
      toggleParasBtn.addEventListener('click', () => {
        articleShowAllParas = !articleShowAllParas;
        renderArticlePanel();
      });
    }

    const prevParaBtn = document.getElementById('btn-story-prev-para');
    if (prevParaBtn) {
      prevParaBtn.addEventListener('click', () => {
        articleParagraphIdx = Math.max(0, articleParagraphIdx - 1);
        renderArticlePanel();
      });
    }

    const finishCurrentArticle = (autoNext) => {
      const firstTime = !state.articlesDone.includes(art.id);
      if (firstTime) state.articlesDone.push(art.id);
      state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
      addXP(firstTime ? 25 : 10);
      playDing();
      launchConfetti();
      if (autoNext) {
        const nextArt = resolveResumeArticle();
        if (nextArt) {
          articleIdSelected = nextArt.id;
          articleStep = 'study';
          articleParagraphIdx = 0;
        }
      }
      saveState();
      renderTodayHome();
      renderArticlePanel();
      showToast(firstTime ? `已完成《${art.cnTitle}》 +25 积分` : '已进入下一篇故事');
    };

    const nextParaBtn = document.getElementById('btn-story-next-para');
    if (nextParaBtn) {
      nextParaBtn.addEventListener('click', () => {
        if (articleParagraphIdx < art.paragraphs.length - 1) {
          articleParagraphIdx++;
          renderArticlePanel();
        } else {
          finishCurrentArticle(true);
        }
      });
    }

    const retellDone = document.getElementById('btn-retell-done');
    if (retellDone) retellDone.addEventListener('click', () => finishCurrentArticle(false));
    const markDoneBtn = document.getElementById('btn-story-mark-done');
    if (markDoneBtn) markDoneBtn.addEventListener('click', () => finishCurrentArticle(true));
    const retellPeek = document.getElementById('btn-retell-peek');
    if (retellPeek) retellPeek.addEventListener('click', () => { articleStep = 'study'; renderArticlePanel(); });

    content.querySelectorAll('[data-read-p]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-read-p'));
        speakText(art.paragraphs[idx].en, Number(btn.getAttribute('data-rate') || '0.9'));
      });
    });
    content.querySelectorAll('[data-shadow-p]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-shadow-p'));
        const p = art.paragraphs[idx];
        if (p) openShadowRecorder(p.en, p.cn || '');
      });
    });
  }

  function renderArticlePickerModal() {
    const weeks = [
      { key: 1, label: '第1周·生活' },
      { key: 2, label: '第2周·出行' },
      { key: 3, label: '第3周·职场' },
      { key: 4, label: '第4周·畅聊' },
      { key: 'custom', label: `我的导入 (${(state.customArticles || []).length})` }
    ];
    const wEl = document.getElementById('article-week-tabs');
    wEl.innerHTML = weeks.map((w) => `
      <button type="button" class="sub-nav-btn ${articleWeekFilter === w.key ? 'active' : ''}" data-pweek="${w.key}">${w.label}</button>
    `).join('');
    wEl.querySelectorAll('[data-pweek]').forEach((b) => {
      b.addEventListener('click', () => {
        const raw = b.getAttribute('data-pweek');
        articleWeekFilter = raw === 'custom' ? 'custom' : Number(raw);
        renderArticlePickerModal();
      });
    });

    const filtered = articleWeekFilter === 'custom'
      ? (state.customArticles || [])
      : getBuiltinArticles().filter((a) => (a.week || 1) === articleWeekFilter);

    const listEl = document.getElementById('article-picker-list');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="text-muted">还没有导入自定义文章，可点击「导入文章」添加。</div>`;
      return;
    }
    listEl.innerHTML = filtered.map((a) => {
      const done = state.articlesDone.includes(a.id);
      const isCur = a.id === articleIdSelected;
      return `
        <button type="button" class="user-item-card ${isCur ? 'current' : ''}" data-pick-art="${a.id}" style="text-align:left; width:100%;">
          <div>
            <div style="font-weight:700; font-size:14px;">${a.cnTitle}</div>
            <div class="text-muted" style="font-size:12px;">${a.title}</div>
          </div>
          <span class="tag-pill ${done ? 'ok' : ''}">${done ? '已完成' : (isCur ? '当前' : '去读')}</span>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-pick-art]').forEach((b) => {
      b.addEventListener('click', () => {
        articleIdSelected = b.getAttribute('data-pick-art');
        articleStep = 'study';
        articleParagraphIdx = 0;
        document.getElementById('article-picker-modal').classList.remove('open');
        renderArticlePanel();
      });
    });
  }

  // ================= 宝宝（小海苔 3-4岁）护眼计时器 + 3 款游戏 + 温暖鼓励 =================
  let kidsUnit = 'all';
  let kidsPhraseGroup = '全部';
  let activeKidsTab = 'books';
  let activeKidsGame = 'find';
  let kidsGameTarget = null;
  let kidsColorCur = null;
  let kidsTimerSec = 600;
  let kidsTimerPaused = false;
  let kidsTimerInterval = null;

  function randomPraise() {
    const list = KIDS.praises || [{ en: 'Great job!', cn: '小海苔太棒啦！' }];
    return list[Math.floor(Math.random() * list.length)];
  }

  function updateKidsTimerDisplay() {
    const el = document.getElementById('kids-timer-display');
    if (!el) return;
    const m = String(Math.floor(kidsTimerSec / 60)).padStart(2, '0');
    const s = String(kidsTimerSec % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
  }

  function startKidsEyeTimer() {
    if (kidsTimerInterval) clearInterval(kidsTimerInterval);
    updateKidsTimerDisplay();
    kidsTimerInterval = setInterval(() => {
      if (getCurrentUser().ageMode !== 'kids' || kidsTimerPaused) return;
      if (kidsTimerSec > 0) {
        kidsTimerSec--;
        updateKidsTimerDisplay();
        if (kidsTimerSec === 0) {
          playDing();
          speakText('Great job today! Time to rest your eyes!', 0.8);
          document.getElementById('kids-rest-modal').classList.add('open');
        }
      }
    }, 1000);
  }

  function openKidsTab(ktab) {
    activeKidsTab = ktab;
    document.querySelectorAll('#kids-top-nav .top-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-kids-tab') === ktab);
    });
    document.querySelectorAll('#kids-workspace > .panel').forEach((p) => {
      p.classList.toggle('active', p.id === `kpanel-${ktab}`);
    });
    if (ktab === 'books') { renderKidsHome(); renderKidsCards(); }
    else if (ktab === 'games') openKidsGame(activeKidsGame);
    else if (ktab === 'speak') renderKidsSay();
  }

  function openKidsGame(g) {
    activeKidsGame = g;
    document.querySelectorAll('[data-kgame]').forEach((b) => {
      b.classList.toggle('btn-primary', b.getAttribute('data-kgame') === g);
    });
    ['find', 'memory', 'color'].forEach((id) => {
      document.getElementById(`kgame-${id}`).style.display = id === g ? 'flex' : 'none';
    });
    if (g === 'find') startKidsFindRound();
    else if (g === 'memory') startKidsMemoryGame();
    else if (g === 'color') startKidsColorRound();
  }

  function renderKidsHome() {
    const today = todayStr();
    const checked = state.checkins.includes(today);
    document.getElementById('btn-kids-checkin').textContent = checked ? '今日已打卡' : '今日打卡领星星';
    document.getElementById('kids-checkin-msg').textContent = checked
      ? `小海苔真棒！已经坚持 ${calcStreak()} 天，攒了 ${state.xp} 颗星星！`
      : '每天点一点、听一听，收集 24 枚可爱小贴纸。';

    const unlocked = Math.min(KIDS.stickers.length, Math.floor(state.xp / 20) + (state.checkins.length ? 1 : 0));
    document.getElementById('kids-sticker-count').textContent = `贴纸 ${unlocked} / ${KIDS.stickers.length}`;
    document.getElementById('kids-sticker-grid').innerHTML = KIDS.stickers.map((st, idx) => `
      <div class="sticker-slot ${idx < unlocked ? 'unlocked' : ''}">${idx < unlocked ? st : '·'}</div>
    `).join('');
  }

  function renderKidsCards() {
    const units = KIDS.units || [{ id: 'all', name: '全部主题', emoji: '' }];
    document.getElementById('kids-heard-badge').textContent = `${state.kidsHeard.length} / ${KIDS.cards.length}`;
    const tabsEl = document.getElementById('kids-cat-tabs');
    tabsEl.innerHTML = units.map((u) => `
      <button type="button" class="sub-nav-btn ${u.id === kidsUnit ? 'active' : ''}" data-kunit="${u.id}">${u.name}</button>
    `).join('');
    tabsEl.querySelectorAll('[data-kunit]').forEach((b) => {
      b.addEventListener('click', () => {
        kidsUnit = b.getAttribute('data-kunit');
        renderKidsCards();
      });
    });

    const list = kidsUnit === 'all' ? KIDS.cards : KIDS.cards.filter((c) => c.unit === kidsUnit);
    const grid = document.getElementById('kids-card-grid');
    grid.innerHTML = list.map((c) => `
      <div class="kid-card" style="background:${c.color};" data-kcard="${c.id}">
        <span class="kid-emoji">${c.emoji}</span>
        <div class="kid-word">${c.word}</div>
        <div class="kid-cn">${c.cn}${state.kidsHeard.includes(c.id) ? ' ✓' : ''}</div>
      </div>
    `).join('');
    grid.querySelectorAll('[data-kcard]').forEach((el) => {
      el.addEventListener('click', () => {
        const item = KIDS.cards.find((x) => x.id === el.getAttribute('data-kcard'));
        if (!item) return;
        const p = randomPraise();
        speakText(`${item.word}! ${item.chant}`, 0.78);
        playDing();
        if (!state.kidsHeard.includes(item.id)) state.kidsHeard.push(item.id);
        addXP(5);
        saveState();
        renderKidsHome();
        renderKidsCards();
        showToast(`${item.word}（${item.cn}）· ${p.cn}`);
      });
    });
  }

  function startKidsFindRound() {
    const pool = kidsUnit === 'all' ? KIDS.cards : KIDS.cards.filter((c) => c.unit === kidsUnit);
    const src = pool.length >= 4 ? pool : KIDS.cards;
    const picked = src.slice().sort(() => Math.random() - 0.5).slice(0, 4);
    kidsGameTarget = picked[Math.floor(Math.random() * picked.length)];
    document.getElementById('kids-game-prompt').textContent = `Where is the ${kidsGameTarget.word}?`;
    const fb = document.getElementById('kids-game-feedback');
    fb.textContent = '';

    const grid = document.getElementById('kids-game-grid');
    grid.innerHTML = picked.map((c) => `
      <div class="kid-card" style="background:${c.color};" data-gpick="${c.id}">
        <span class="kid-emoji">${c.emoji}</span>
        <div class="kid-cn">${c.cn}</div>
      </div>
    `).join('');
    grid.querySelectorAll('[data-gpick]').forEach((el) => {
      el.addEventListener('click', () => {
        if (el.getAttribute('data-gpick') === kidsGameTarget.id) {
          const p = randomPraise();
          playDing();
          launchConfetti();
          speakText(`${p.en} ${kidsGameTarget.word}!`, 0.82);
          fb.style.color = 'var(--nori)';
          fb.textContent = `${p.cn}（+10 星星）`;
          state.kidsGamesWon = (state.kidsGamesWon || 0) + 1;
          addXP(10);
          saveState();
          renderKidsHome();
          setTimeout(() => startKidsFindRound(), 1400);
        } else {
          speakText('Try again, you can do it!', 0.85);
          fb.style.color = 'var(--warm-orange)';
          fb.textContent = `再听一遍找找看：${kidsGameTarget.word}`;
        }
      });
    });
    speakText(`Where is the ${kidsGameTarget.word}?`, 0.78);
  }

  function startKidsMemoryGame() {
    const pairCards = KIDS.cards.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    const deck = [...pairCards, ...pairCards].sort(() => Math.random() - 0.5);
    const grid = document.getElementById('kids-memory-grid');
    const fb = document.getElementById('kids-memory-feedback');
    fb.textContent = '';
    let firstIdx = null;
    let lock = false;
    let matchedCount = 0;

    grid.innerHTML = deck.map((c, idx) => `
      <button type="button" class="memory-card" data-midx="${idx}">?</button>
    `).join('');

    const btns = Array.from(grid.querySelectorAll('.memory-card'));
    btns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (lock || btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
        const card = deck[idx];
        btn.classList.add('flipped');
        btn.innerHTML = `<span style="font-size:34px;">${card.emoji}</span><span style="font-size:12px;">${card.word}</span>`;
        speakText(card.word, 0.8);

        if (firstIdx === null) {
          firstIdx = idx;
        } else {
          lock = true;
          const prevIdx = firstIdx;
          firstIdx = null;
          if (deck[prevIdx].id === card.id) {
            btns[prevIdx].classList.add('matched');
            btn.classList.add('matched');
            matchedCount++;
            playDing();
            const p = randomPraise();
            fb.style.color = 'var(--nori)';
            fb.textContent = `${p.cn} 配对成功！`;
            addXP(10);
            saveState();
            renderKidsHome();
            lock = false;
            if (matchedCount === pairCards.length) {
              launchConfetti();
              speakText('Amazing! You matched them all!', 0.82);
            }
          } else {
            setTimeout(() => {
              btns[prevIdx].classList.remove('flipped');
              btns[prevIdx].textContent = '?';
              btn.classList.remove('flipped');
              btn.textContent = '?';
              lock = false;
            }, 650);
          }
        }
      });
    });
  }

  function startKidsColorRound() {
    const list = KIDS.colorChallenges || [];
    if (!list.length) return;
    kidsColorCur = list[Math.floor(Math.random() * list.length)];
    const promptEl = document.getElementById('kids-color-prompt');
    promptEl.innerHTML = `Find something <span style="color:${kidsColorCur.hex};">${kidsColorCur.colorEn}</span>（${kidsColorCur.colorCn}）!`;
    const fb = document.getElementById('kids-color-feedback');
    fb.textContent = '';

    const options = [kidsColorCur.target, ...kidsColorCur.others].sort(() => Math.random() - 0.5);
    const grid = document.getElementById('kids-color-grid');
    grid.innerHTML = options.map((o, idx) => `
      <div class="kid-card" style="background:var(--paper-surface);" data-cidx="${idx}">
        <span class="kid-emoji">${o.emoji}</span>
        <div class="kid-word">${o.word}</div>
        <div class="kid-cn">${o.cn}</div>
      </div>
    `).join('');

    grid.querySelectorAll('[data-cidx]').forEach((el) => {
      el.addEventListener('click', () => {
        const picked = options[Number(el.getAttribute('data-cidx'))];
        if (picked.word === kidsColorCur.target.word) {
          const p = randomPraise();
          playDing();
          launchConfetti();
          speakText(`${p.en} ${picked.word} is ${kidsColorCur.colorEn}!`, 0.8);
          fb.style.color = 'var(--nori)';
          fb.textContent = `${p.cn}（+10 星星）`;
          addXP(10);
          saveState();
          renderKidsHome();
          setTimeout(() => startKidsColorRound(), 1400);
        } else {
          speakText(`Try again! Find ${kidsColorCur.colorEn}!`, 0.82);
          fb.style.color = 'var(--warm-orange)';
          fb.textContent = `再找找看哪一个是${kidsColorCur.colorCn}的哟！`;
        }
      });
    });
    speakText(`Find something ${kidsColorCur.colorEn}!`, 0.78);
  }

  function renderKidsSay() {
    const groups = ['全部', '礼貌问候', '表达想法', '做动作学英语'];
    const tabs = document.getElementById('kids-phrase-tabs');
    tabs.innerHTML = groups.map((g) => `
      <button type="button" class="btn btn-sm ${g === kidsPhraseGroup ? 'btn-primary' : ''}" data-kpg="${g}">${g}</button>
    `).join('');
    tabs.querySelectorAll('[data-kpg]').forEach((b) => {
      b.addEventListener('click', () => {
        kidsPhraseGroup = b.getAttribute('data-kpg');
        renderKidsSay();
      });
    });

    const list = kidsPhraseGroup === '全部' ? KIDS.phrases : KIDS.phrases.filter((p) => p.group === kidsPhraseGroup);
    const listEl = document.getElementById('kids-phrase-list');
    listEl.innerHTML = list.map((p) => {
      const done = state.kidsPhrasesSaid.includes(p.id);
      return `
        <div class="sentence-row" style="background:${done ? 'var(--nori-soft)' : 'var(--paper-surface)'};">
          <div class="flex-row" style="justify-content:space-between;">
            <strong style="font-size:19px;">${p.en}</strong>
            <div class="flex-row" style="gap:6px;">
              <button type="button" class="btn btn-soft btn-sm" data-ksay-play="${p.en}">听发音</button>
              <button type="button" class="btn btn-sm" data-kshadow-en="${p.en.replace(/"/g, '&quot;')}" data-kshadow-cn="${(p.cn || '').replace(/"/g, '&quot;')}">🎙️ 跟读</button>
            </div>
          </div>
          <div class="text-muted" style="margin:4px 0 10px;">${p.cn} · ${p.tip}</div>
          <button type="button" class="btn ${done ? '' : 'btn-primary'} btn-sm" data-ksay-done="${p.id}">
            ${done ? '宝宝已学会 ✓' : '宝宝跟着说啦 (+10 星星)'}
          </button>
        </div>
      `;
    }).join('');
    listEl.querySelectorAll('[data-ksay-play]').forEach((b) => {
      b.addEventListener('click', () => speakText(b.getAttribute('data-ksay-play'), 0.75));
    });
    listEl.querySelectorAll('[data-kshadow-en]').forEach((b) => {
      b.addEventListener('click', () => openShadowRecorder(b.getAttribute('data-kshadow-en'), b.getAttribute('data-kshadow-cn')));
    });
    listEl.querySelectorAll('[data-ksay-done]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-ksay-done');
        if (!state.kidsPhrasesSaid.includes(id)) state.kidsPhrasesSaid.push(id);
        const pr = randomPraise();
        playDing();
        launchConfetti();
        addXP(10);
        saveState();
        renderKidsSay();
        renderKidsHome();
        showToast(`${pr.cn} +10 星星`);
      });
    });
  }

  // ================= 全站通用录音跟读与原音 A/B 对比弹窗 =================
  let shadowTargetEn = '';
  let shadowTargetCn = '';
  let shadowRecorder = null;
  let shadowStream = null;
  let shadowChunks = [];
  let shadowAudioUrl = '';
  let shadowTimerId = null;
  let shadowSec = 0;
  let isShadowRecording = false;
  let shadowHasRecorded = false;

  function resetShadowUI(msg = '') {
    const card = document.getElementById('shadow-rec-card');
    const st = document.getElementById('shadow-rec-state');
    const tm = document.getElementById('shadow-rec-timer');
    const btn = document.getElementById('btn-shadow-toggle');
    const wrap = document.getElementById('shadow-audio-wrap');
    const cmp = document.getElementById('shadow-compare-row');
    const retry = document.getElementById('btn-shadow-retry');
    const hint = document.getElementById('shadow-rec-hint');
    if (card) card.classList.remove('recording', 'done', 'error');
    if (st) st.textContent = '准备跟读录音';
    if (tm) tm.textContent = '00:00';
    if (btn) { btn.style.display = 'flex'; btn.textContent = '🎙️ 开始录音'; }
    if (wrap) wrap.style.display = 'none';
    if (cmp) cmp.style.display = 'none';
    if (retry) retry.style.display = 'none';
    if (hint) hint.textContent = msg;
  }

  function stopShadowStreamOnly() {
    if (shadowTimerId) {
      clearInterval(shadowTimerId);
      shadowTimerId = null;
    }
    if (shadowRecorder && shadowRecorder.state !== 'inactive') {
      try { shadowRecorder.stop(); } catch {}
    }
    if (shadowStream) {
      shadowStream.getTracks().forEach((t) => t.stop());
      shadowStream = null;
    }
    isShadowRecording = false;
  }

  function closeShadowRecorder() {
    stopShadowStreamOnly();
    const player = document.getElementById('shadow-audio-player');
    if (player) { player.pause(); player.removeAttribute('src'); }
    if (shadowAudioUrl) {
      URL.revokeObjectURL(shadowAudioUrl);
      shadowAudioUrl = '';
    }
    const modal = document.getElementById('shadow-rec-modal');
    if (modal) modal.classList.remove('open');
  }

  function openShadowRecorder(en, cn = '') {
    stopActiveRecording(false);
    stopShadowStreamOnly();
    shadowTargetEn = (en || '').trim();
    shadowTargetCn = (cn || '').trim();
    shadowHasRecorded = false;
    if (shadowAudioUrl) {
      URL.revokeObjectURL(shadowAudioUrl);
      shadowAudioUrl = '';
    }
    const enEl = document.getElementById('shadow-target-en');
    const cnEl = document.getElementById('shadow-target-cn');
    if (enEl) enEl.textContent = shadowTargetEn;
    if (cnEl) cnEl.textContent = shadowTargetCn;
    resetShadowUI('先点「原速原音」听一遍，再点下方按钮开始录音。');
    const modal = document.getElementById('shadow-rec-modal');
    if (modal) modal.classList.add('open');
  }

  async function toggleShadowRecording() {
    const card = document.getElementById('shadow-rec-card');
    const st = document.getElementById('shadow-rec-state');
    const tm = document.getElementById('shadow-rec-timer');
    const btn = document.getElementById('btn-shadow-toggle');
    const wrap = document.getElementById('shadow-audio-wrap');
    const player = document.getElementById('shadow-audio-player');
    const cmp = document.getElementById('shadow-compare-row');
    const retry = document.getElementById('btn-shadow-retry');
    const hint = document.getElementById('shadow-rec-hint');

    if (isShadowRecording) {
      stopShadowStreamOnly();
      if (card) { card.classList.remove('recording', 'error'); card.classList.add('done'); }
      if (st) st.textContent = '录音完成 · 可回放对比';
      if (btn) btn.style.display = 'none';
      if (cmp) cmp.style.display = 'grid';
      if (retry) retry.style.display = 'inline-flex';
      if (hint) hint.textContent = '点「先原音再听我」，听听重音、尾音和语调的差异。';
      shadowHasRecorded = true;
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (card) { card.classList.remove('recording', 'done'); card.classList.add('error'); }
      if (st) st.textContent = '当前浏览器不支持录音';
      if (hint) hint.textContent = '请使用 Safari / Chrome 允许麦克风权限，或先点「原速原音 / 慢速原音」口头跟读。';
      showToast('当前环境不支持浏览器录音');
      return;
    }

    try {
      window.speechSynthesis?.cancel();
      shadowStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      shadowChunks = [];
      if (shadowAudioUrl) {
        URL.revokeObjectURL(shadowAudioUrl);
        shadowAudioUrl = '';
      }
      shadowRecorder = new MediaRecorder(shadowStream);
      shadowRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) shadowChunks.push(e.data);
      };
      shadowRecorder.onstop = () => {
        if (shadowChunks.length) {
          const blob = new Blob(shadowChunks, { type: shadowRecorder.mimeType || 'audio/webm' });
          shadowAudioUrl = URL.createObjectURL(blob);
          if (player) player.src = shadowAudioUrl;
          if (wrap) wrap.style.display = 'block';
        }
      };
      shadowRecorder.start();
      isShadowRecording = true;
      shadowSec = 0;

      if (card) { card.classList.remove('done', 'error'); card.classList.add('recording'); }
      if (st) st.textContent = '正在录音';
      if (tm) tm.textContent = '00:00';
      if (btn) btn.textContent = '⏹ 停止录音';
      if (wrap) wrap.style.display = 'none';
      if (cmp) cmp.style.display = 'none';
      if (retry) retry.style.display = 'none';
      if (hint) hint.textContent = '读完后点下方「停止录音」，即可回放听自己的发音。';

      shadowTimerId = setInterval(() => {
        shadowSec++;
        if (tm) tm.textContent = formatMMSS(shadowSec);
      }, 1000);
    } catch {
      if (card) { card.classList.remove('recording', 'done'); card.classList.add('error'); }
      if (st) st.textContent = '未获得麦克风权限';
      if (btn) btn.textContent = '重新尝试录音';
      if (hint) hint.textContent = '请在浏览器设置中允许麦克风权限；也可以先听「原速/慢速原音」跟读。';
      showToast('未获得麦克风权限');
    }
  }

  function playShadowMine() {
    const player = document.getElementById('shadow-audio-player');
    if (!shadowAudioUrl || !player) {
      showToast('还没有可回放的录音');
      return;
    }
    window.speechSynthesis?.cancel();
    player.currentTime = 0;
    player.play().catch(() => showToast('录音回放失败，请点下方播放条重试'));
  }

  function playShadowABCompare() {
    if (!shadowAudioUrl) {
      showToast('请先录一段音再对比');
      return;
    }
    const hint = document.getElementById('shadow-rec-hint');
    if (hint) hint.textContent = '正在播放：1. 标准原音 → 马上播放你的录音...';
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(shadowTargetEn);
        u.lang = 'en-US';
        u.rate = 0.88;
        u.onend = () => {
          setTimeout(() => {
            if (hint) hint.textContent = '正在播放：2. 你的录音（对比听一听差异）';
            playShadowMine();
          }, 380);
        };
        u.onerror = () => playShadowMine();
        window.speechSynthesis.speak(u);
        return;
      } catch {}
    }
    playShadowMine();
  }

  // ================= 成员切换、主题与工作区应用 =================
  function renderActiveWorkspace() {
    if (getCurrentUser().ageMode === 'kids') {
      renderKidsHome();
      renderKidsCards();
      renderKidsSay();
    } else {
      renderTodayHome();
      if (activeMainTab === 'practice') openPracticeSub(activePracticeSub);
      if (activeMainTab === 'stories') renderArticlePanel();
    }
  }

  function applyUserModeUI() {
    const user = getCurrentUser();
    const isKids = user.ageMode === 'kids';
    const theme = user.theme || (isKids ? 'nori' : 'dad');

    document.body.classList.remove('persona-dad', 'persona-mom', 'persona-nori', 'mode-kids');
    document.body.classList.add(`persona-${theme}`);
    if (isKids) document.body.classList.add('mode-kids');

    document.getElementById('cur-user-name').textContent = user.name;
    const pAssets = getPersonaAssets(user);
    const avatarEl = document.getElementById('cur-user-avatar');
    if (avatarEl) {
      avatarEl.src = pAssets.avatar;
      avatarEl.alt = `${user.name} 头像`;
    }
    const homeHeroEl = document.getElementById('home-hero-img');
    if (homeHeroEl) {
      homeHeroEl.src = pAssets.homeHero;
      homeHeroEl.alt = `${user.name} 首页插画`;
    }
    refreshFamilyWeekEntryLabel();
    stopActiveRecording(false);
    document.getElementById('adult-top-nav').style.display = isKids ? 'none' : 'grid';
    document.getElementById('kids-top-nav').style.display = isKids ? 'grid' : 'none';
    document.getElementById('adult-workspace').style.display = isKids ? 'none' : 'block';
    document.getElementById('kids-workspace').style.display = isKids ? 'block' : 'none';

    articleIdSelected = '';
    articleParagraphIdx = 0;
    if (isKids) {
      startKidsEyeTimer();
      openKidsTab(activeKidsTab);
    } else {
      openAdultMainTab(activeMainTab);
    }
  }

  function renderUserModal() {
    const listEl = document.getElementById('user-list-grid');
    listEl.innerHTML = users.map((u) => {
      const roleText = u.ageMode === 'kids' ? '幼儿 3-4岁' : '成人';
      const uAvatar = getPersonaAssets(u).avatar;
      return `
        <button type="button" class="user-item-card ${u.id === currentUserId ? 'current' : ''}" data-pick-uid="${u.id}" style="width:100%; text-align:left;">
          <div class="flex-row" style="gap:10px;">
            <img src="${uAvatar}" alt="${u.name}" class="member-avatar" style="width:40px; height:40px;" />
            <div>
              <div style="font-weight:700; font-size:15px;">${u.name}</div>
              <div class="text-muted" style="font-size:12px;">${roleText}</div>
            </div>
          </div>
          <span class="tag-pill ${u.id === currentUserId ? 'ok' : ''}">${u.id === currentUserId ? '当前' : '切换'}</span>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-pick-uid]').forEach((el) => {
      el.addEventListener('click', () => {
        const uid = el.getAttribute('data-pick-uid');
        if (uid !== currentUserId) {
          currentUserId = uid;
          localStorage.setItem(CUR_UID_LS_KEY, currentUserId);
          state = loadState(currentUserId);
          activeMainTab = 'today';
          activeKidsTab = 'books';
          applyUserModeUI();
          pullRemoteState(false);
          showToast(`已切换为「${getCurrentUser().name}」`);
        }
        document.getElementById('user-modal').classList.remove('open');
      });
    });
  }

  // ================= 每日提醒 =================
  function triggerReminder(isTest = false) {
    playDing();
    const rec = getTodayRecommendation();
    const msg = `${getCurrentUser().name}，${rec.heading}，花 10 分钟完成今天的练习吧。`;
    document.getElementById('modal-reminder-text').textContent = msg;
    document.getElementById('force-reminder-modal').classList.add('open');
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('海苔英语成长记 · 每日提醒', { body: msg });
    }
    if (!isTest) {
      state.reminder.lastNotifiedDate = todayStr();
      saveState();
    }
  }

  setInterval(() => {
    if (!state.reminder.enabled) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    if (hhmm === state.reminder.time && state.reminder.lastNotifiedDate !== todayStr()) {
      triggerReminder(false);
    }
  }, 25000);

  // ================= 暗黑 / 隐身 / 迷你小窗 / 测试模拟徽标 =================
  const urlParams = new URLSearchParams(window.location.search);
  const isMiniMode = urlParams.get('mini') === '1';
  let isDark = urlParams.get('dark') === '1' || (urlParams.get('dark') !== '0' && localStorage.getItem(DARK_LS_KEY) === '1');
  let isStealth = urlParams.get('stealth') === '1' || (urlParams.get('stealth') !== '0' && localStorage.getItem(STEALTH_LS_KEY) === '1');

  function applyThemeUI() {
    document.body.classList.toggle('theme-dark', isDark || isStealth);
    document.body.classList.toggle('theme-stealth', isStealth);
    document.body.classList.toggle('mode-mini', isMiniMode);
    const darkBtn = document.getElementById('btn-toggle-dark');
    if (darkBtn) darkBtn.textContent = isDark ? '切回暖纸白' : '暗黑模式';
    const stealthBtn = document.getElementById('btn-toggle-stealth');
    if (stealthBtn) stealthBtn.textContent = isStealth ? '退出隐身' : '半透明隐身';
  }

  // 仅限 localhost 测试环境挂载模拟徽标占位（精确 197x64, right:0, bottom:0）
  if (urlParams.get('mockBadge') === '1' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    const mock = document.createElement('div');
    mock.id = 'mock-netlify-badge';
    mock.className = 'mock-netlify-badge';
    mock.innerHTML = '<div class="mock-netlify-pill">Powered by Netlify</div>';
    document.body.appendChild(mock);
  }

  // ================= 全部事件绑定 =================
  function bindAllEvents() {
    // 子页面 < 返回首页按钮
    document.querySelectorAll('[data-back-home]').forEach((b) => {
      b.addEventListener('click', () => {
        stopActiveRecording(false);
        openAdultMainTab('today');
      });
    });

    // 顶部三等宽导航
    document.querySelectorAll('#adult-top-nav .top-nav-btn').forEach((b) => {
      b.addEventListener('click', () => {
        stopActiveRecording(false);
        openAdultMainTab(b.getAttribute('data-main-tab'));
      });
    });
    document.querySelectorAll('#kids-top-nav .top-nav-btn').forEach((b) => {
      b.addEventListener('click', () => openKidsTab(b.getAttribute('data-kids-tab')));
    });
    document.querySelectorAll('#practice-sub-nav .sub-nav-btn').forEach((b) => {
      b.addEventListener('click', () => openPracticeSub(b.getAttribute('data-sub')));
    });

    // 首页主按钮 & 自由练习 3 入口
    document.getElementById('btn-today-cta').addEventListener('click', () => {
      if (typeof currentTodayAction === 'function') currentTodayAction();
    });
    document.getElementById('free-go-words').addEventListener('click', () => {
      wordFilter = 'all';
      wordMode = 'flashcard';
      openAdultMainTab('practice', 'words');
    });
    document.getElementById('free-go-stories').addEventListener('click', () => openAdultMainTab('stories'));
    document.getElementById('free-go-speak').addEventListener('click', () => openAdultMainTab('practice', 'speak'));

    // 首页复习入口（精确队列一致）
    document.getElementById('btn-review-due').addEventListener('click', () => {
      wordFilter = 'due';
      wordMode = 'flashcard';
      wordIndex = 0;
      openAdultMainTab('practice', 'words');
    });
    document.getElementById('btn-review-new').addEventListener('click', () => {
      wordFilter = 'new';
      wordMode = 'flashcard';
      wordIndex = 0;
      openAdultMainTab('practice', 'words');
    });
    document.getElementById('btn-review-all').addEventListener('click', () => {
      wordFilter = 'all';
      wordMode = 'flashcard';
      wordIndex = 0;
      openAdultMainTab('practice', 'words');
    });

    // 打卡、学习报告、设置入口
    document.getElementById('btn-checkin').addEventListener('click', () => {
      const today = todayStr();
      if (!state.checkins.includes(today)) {
        state.checkins.push(today);
        addXP(30);
        playDing();
        launchConfetti();
        saveState();
        renderTodayHome();
        showToast('今日打卡成功 +30 积分');
      } else {
        showToast('今天已经打过卡了');
      }
    });

    document.getElementById('btn-copy-report').addEventListener('click', async () => {
      const t = state.todayStats;
      const report = [
        `【${getCurrentUser().name} · 海苔英语学习报告 ${t.date}】`,
        `- 连续打卡：${calcStreak()} 天 | 累计积分：${state.xp}`,
        `- 今日进度：单词 ${t.wordsDone || 0}/5 · 语法 ${t.quizDone || 0}/2 · 开口 ${t.speakDone || 0}/2`,
        `- 易错词：${(t.wrongWords || []).length ? t.wrongWords.join(', ') : '暂无'}`
      ].join('\n');
      try {
        await navigator.clipboard.writeText(report);
        showToast('已复制今日学习报告');
      } catch {
        prompt('请复制学习报告：', report);
      }
    });

    const openSettings = () => document.getElementById('settings-modal').classList.add('open');
    document.getElementById('btn-open-settings').addEventListener('click', openSettings);
    document.getElementById('btn-users-open-settings').addEventListener('click', () => {
      document.getElementById('user-modal').classList.remove('open');
      openSettings();
    });
    document.getElementById('btn-close-settings').addEventListener('click', () => {
      document.getElementById('settings-modal').classList.remove('open');
    });

    // 成员切换弹窗
    document.getElementById('btn-open-users').addEventListener('click', () => {
      renderUserModal();
      document.getElementById('user-modal').classList.add('open');
    });
    document.getElementById('btn-close-users').addEventListener('click', () => {
      document.getElementById('user-modal').classList.remove('open');
    });
    document.getElementById('btn-create-user').addEventListener('click', () => {
      const nameInput = document.getElementById('new-user-name');
      const name = nameInput.value.trim();
      const rawMode = document.getElementById('new-user-age').value;
      const [ageMode, theme] = rawMode.split(':');
      if (!name) {
        showToast('请输入成员名字');
        return;
      }
      const colorMap = { dad: '#057751', mom: '#C25968', nori: '#E87A24' };
      const newUser = { id: 'u_' + Date.now().toString(36), name, ageMode, theme, badgeColor: colorMap[theme] || '#057751' };
      users.push(newUser);
      saveUsersDirectory();
      currentUserId = newUser.id;
      localStorage.setItem(CUR_UID_LS_KEY, currentUserId);
      state = defaultState();
      saveState();
      nameInput.value = '';
      document.getElementById('user-modal').classList.remove('open');
      applyUserModeUI();
      showToast(`已创建成员「${name}」`);
    });

    // 设置弹窗内功能
    document.getElementById('db-sync-pill').addEventListener('click', () => {
      pullUsersDirectory().then(() => pullRemoteState(true));
    });
    document.getElementById('btn-toggle-dark').addEventListener('click', () => {
      isDark = !isDark;
      if (!isDark) isStealth = false;
      localStorage.setItem(DARK_LS_KEY, isDark ? '1' : '0');
      localStorage.setItem(STEALTH_LS_KEY, isStealth ? '1' : '0');
      applyThemeUI();
    });
    document.getElementById('btn-toggle-stealth').addEventListener('click', () => {
      isStealth = !isStealth;
      if (isStealth) isDark = true;
      localStorage.setItem(STEALTH_LS_KEY, isStealth ? '1' : '0');
      localStorage.setItem(DARK_LS_KEY, isDark ? '1' : '0');
      applyThemeUI();
    });
    document.getElementById('btn-open-mini').addEventListener('click', () => {
      const w = 390, h = 560;
      const left = Math.max(0, (window.screen.availWidth || 1280) - w - 18);
      const top = Math.max(0, (window.screen.availHeight || 720) - h - 24);
      window.open(`${location.origin}${location.pathname}?mini=1&dark=1`, 'NoriMini', `width=${w},height=${h},left=${left},top=${top},resizable=yes`);
    });
    document.getElementById('btn-save-reminder').addEventListener('click', async () => {
      const tVal = document.getElementById('reminder-time').value || '20:30';
      if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission();
      state.reminder.enabled = true;
      state.reminder.time = tVal;
      saveState();
      renderTodayHome();
      showToast(`已开启每天 ${tVal} 提醒`);
    });
    document.getElementById('btn-test-reminder').addEventListener('click', () => {
      document.getElementById('settings-modal').classList.remove('open');
      triggerReminder(true);
    });
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nori-english-${currentUserId}-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出备份文件');
    });
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      if (confirm(`确定清空「${getCurrentUser().name}」的进度吗？`)) {
        state = defaultState();
        saveState();
        renderActiveWorkspace();
        showToast('已重置当前成员进度');
      }
    });

    // 提醒弹窗按钮
    document.getElementById('btn-modal-dismiss').addEventListener('click', () => {
      document.getElementById('force-reminder-modal').classList.remove('open');
    });
    document.getElementById('btn-modal-go-today').addEventListener('click', () => {
      document.getElementById('force-reminder-modal').classList.remove('open');
      if (typeof currentTodayAction === 'function') currentTodayAction();
    });

    // 词书与练习模式抽屉弹窗
    document.getElementById('btn-open-wordbook').addEventListener('click', () => {
      renderWordbookModal();
      document.getElementById('wordbook-modal').classList.add('open');
    });
    document.getElementById('btn-close-wordbook').addEventListener('click', () => {
      document.getElementById('wordbook-modal').classList.remove('open');
    });

    // 单词面板事件
    document.querySelectorAll('[data-wfilter]').forEach((b) => {
      b.addEventListener('click', () => {
        wordFilter = b.getAttribute('data-wfilter');
        wordIndex = 0;
        document.getElementById('wordbook-modal').classList.remove('open');
        renderWordPanel();
      });
    });
    document.getElementById('mode-flashcard').addEventListener('click', () => { wordMode = 'flashcard'; document.getElementById('wordbook-modal').classList.remove('open'); renderWordPanel(); });
    document.getElementById('mode-dictation').addEventListener('click', () => { wordMode = 'dictation'; document.getElementById('wordbook-modal').classList.remove('open'); renderWordPanel(); });
    document.getElementById('mode-match').addEventListener('click', () => { wordMode = 'match'; document.getElementById('wordbook-modal').classList.remove('open'); renderWordPanel(); startMatchGame(); });
    document.getElementById('mode-story').addEventListener('click', () => { wordMode = 'story'; document.getElementById('wordbook-modal').classList.remove('open'); renderWordPanel(); renderStoryFill(); });
    document.getElementById('btn-match-restart').addEventListener('click', startMatchGame);
    document.getElementById('btn-story-next').addEventListener('click', () => { storyFillIndex++; renderStoryFill(); });
    document.getElementById('btn-story-speak').addEventListener('click', () => {
      const cur = DATA.storyFillDrills[storyFillIndex % DATA.storyFillDrills.length];
      speakText(cur.sentence.replace('______', cur.answer), 0.9);
    });
    document.getElementById('btn-speak-word').addEventListener('click', () => {
      const list = getActiveWordList();
      if (list.length) speakText(list[wordIndex % list.length].word, 0.85);
    });
    document.getElementById('btn-shadow-word').addEventListener('click', () => {
      const list = getActiveWordList();
      if (list.length) {
        const w = list[wordIndex % list.length];
        openShadowRecorder(w.word, `${w.phonetic || ''} · ${w.meaning || ''}`);
      }
    });
    document.getElementById('btn-speak-example').addEventListener('click', () => {
      const list = getActiveWordList();
      if (list.length) speakText(list[wordIndex % list.length].example, 0.88);
    });
    document.getElementById('btn-shadow-example').addEventListener('click', () => {
      const list = getActiveWordList();
      if (list.length) {
        const w = list[wordIndex % list.length];
        openShadowRecorder(w.example, w.cn || '');
      }
    });
    document.getElementById('btn-toggle-meaning').addEventListener('click', () => {
      const el = document.getElementById('word-detail');
      const btn = document.getElementById('btn-toggle-meaning');
      const willShow = el.style.display === 'none';
      el.style.display = willShow ? 'flex' : 'none';
      if (btn) btn.textContent = willShow ? '收起释义' : '查看释义与例句';
    });
    document.getElementById('btn-dict-speak').addEventListener('click', () => {
      const list = getActiveWordList().length ? getActiveWordList() : DATA.words;
      speakText(list[wordIndex % list.length].word, 0.85);
    });
    document.getElementById('btn-dict-hint').addEventListener('click', () => {
      const list = getActiveWordList().length ? getActiveWordList() : DATA.words;
      const w = list[wordIndex % list.length].word;
      document.getElementById('dict-feedback').style.color = 'var(--nori)';
      document.getElementById('dict-feedback').textContent = `首字母：${w[0]}（共 ${w.length} 个字母）`;
    });
    document.getElementById('btn-dict-check').addEventListener('click', checkWordDictation);
    document.getElementById('dict-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkWordDictation(); });
    document.getElementById('btn-dict-next').addEventListener('click', () => { wordIndex++; renderWordPanel(); });

    // 5秒反应、常用句、口语事件
    document.getElementById('btn-reflex-play').addEventListener('click', () => speakText(DATA.reflexDrills[reflexIndex % DATA.reflexDrills.length].promptEn, 1.0));
    document.getElementById('btn-reflex-slow').addEventListener('click', () => speakText(DATA.reflexDrills[reflexIndex % DATA.reflexDrills.length].promptEn, 0.75));
    document.getElementById('btn-reflex-peek').addEventListener('click', () => {
      const el = document.getElementById('reflex-prompt-cn');
      el.style.display = el.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('btn-reflex-next').addEventListener('click', () => { reflexIndex++; renderReflexDrill(true); });
    document.getElementById('btn-reflex-shadow').addEventListener('click', () => {
      const right = DATA.reflexDrills[reflexIndex % DATA.reflexDrills.length].options.find((x) => x.isNative);
      if (right) speakText(right.text, 0.88);
    });
    document.getElementById('btn-new-sent-dict').addEventListener('click', () => { sentDictIndex++; renderSentencePanel(); });
    document.getElementById('btn-sent-dict-speak').addEventListener('click', () => speakText(DATA.sentences[sentDictIndex % DATA.sentences.length].en, 0.86));
    document.getElementById('btn-sent-dict-check').addEventListener('click', checkSentenceDictation);
    document.getElementById('sent-dict-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkSentenceDictation(); });
    document.getElementById('btn-mic').addEventListener('click', startMicRecognition);
    document.getElementById('btn-rec-toggle').addEventListener('click', toggleRealRecording);
    document.getElementById('btn-speak-demo').addEventListener('click', () => {
      const enEl = document.getElementById('speak-target-en');
      if (enEl && enEl.textContent.trim()) speakText(enEl.textContent.trim(), 0.88);
    });
    document.getElementById('btn-rec-play').addEventListener('click', () => {
      if (!recordedAudioUrl) {
        showToast('暂无可回放的录音');
        return;
      }
      const audio = new Audio(recordedAudioUrl);
      audio.play().catch(() => showToast('录音回放失败'));
    });
    document.getElementById('btn-rec-retry').addEventListener('click', () => {
      resetRecordingUI('');
      toggleRealRecording();
    });
    document.getElementById('btn-speak-next-line').addEventListener('click', () => {
      scenarioIndex = (scenarioIndex + 1) % getAllScenarios().length;
      renderScenario();
    });
    const restartScBtn = document.getElementById('btn-scenario-restart');
    if (restartScBtn) restartScBtn.addEventListener('click', () => renderScenario());
    const goUsBtn = document.getElementById('btn-go-us-travel');
    if (goUsBtn) {
      goUsBtn.addEventListener('click', () => {
        scenarioIndex = 0;
        openAdultMainTab('practice', 'speak');
      });
    }
    document.getElementById('btn-chat-send').addEventListener('click', () => handleUserSpeak(document.getElementById('chat-input').value));
    document.getElementById('chat-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') handleUserSpeak(document.getElementById('chat-input').value); });

    // 故事选篇、显隐与导入弹窗
    document.getElementById('btn-open-picker').addEventListener('click', () => {
      renderArticlePickerModal();
      document.getElementById('article-picker-modal').classList.add('open');
    });
    document.getElementById('btn-close-picker').addEventListener('click', () => {
      document.getElementById('article-picker-modal').classList.remove('open');
    });
    document.getElementById('btn-toggle-cn').addEventListener('click', () => { showCn = !showCn; renderArticlePanel(); });
    document.getElementById('btn-toggle-skeleton').addEventListener('click', () => { showSkeleton = !showSkeleton; renderArticlePanel(); });
    document.getElementById('btn-open-import').addEventListener('click', () => document.getElementById('import-article-modal').classList.add('open'));
    const closeImport = () => document.getElementById('import-article-modal').classList.remove('open');
    document.getElementById('btn-close-import').addEventListener('click', closeImport);
    document.getElementById('btn-cancel-import').addEventListener('click', closeImport);
    document.getElementById('btn-save-import').addEventListener('click', () => {
      const title = document.getElementById('import-title').value.trim();
      const rawEn = document.getElementById('import-en').value.trim();
      const rawCn = document.getElementById('import-cn').value.trim();
      if (!title || !rawEn) {
        showToast('请填写标题和英文正文');
        return;
      }
      const enSents = rawEn.replace(/\r/g, '').split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
      const cnLines = rawCn ? rawCn.replace(/\r/g, '').split(/(?<=[。！？])\s*|\n+/).map((s) => s.trim()).filter(Boolean) : [];
      const newArt = {
        id: 'ca_' + Date.now().toString(36),
        isCustom: true,
        title,
        cnTitle: title,
        level: `自定义 · ${enSents.length} 句`,
        retellHints: enSents.slice(0, 3).map((s) => s.split(/\s+/).slice(0, 5).join(' ') + ' ...'),
        paragraphs: enSents.map((en, i) => ({ en, cn: cnLines[i] || '', skeleton: '' }))
      };
      state.customArticles.unshift(newArt);
      articleIdSelected = newArt.id;
      articleWeekFilter = 'custom';
      articleStep = 'study';
      saveState();
      document.getElementById('import-title').value = '';
      document.getElementById('import-en').value = '';
      document.getElementById('import-cn').value = '';
      closeImport();
      renderArticlePanel();
      showToast(`已导入《${title}》`);
    });

    // 宝宝事件
    document.querySelectorAll('[data-ktimer]').forEach((b) => {
      b.addEventListener('click', () => {
        kidsTimerSec = Number(b.getAttribute('data-ktimer')) * 60;
        kidsTimerPaused = false;
        document.getElementById('btn-ktimer-toggle').textContent = '暂停';
        updateKidsTimerDisplay();
        showToast(`已设置护眼计时 ${b.textContent}`);
      });
    });
    document.getElementById('btn-ktimer-toggle').addEventListener('click', () => {
      kidsTimerPaused = !kidsTimerPaused;
      document.getElementById('btn-ktimer-toggle').textContent = kidsTimerPaused ? '继续' : '暂停';
    });
    document.getElementById('btn-kids-rest-more').addEventListener('click', () => {
      kidsTimerSec = 300;
      document.getElementById('kids-rest-modal').classList.remove('open');
      updateKidsTimerDisplay();
    });
    document.getElementById('btn-kids-rest-ok').addEventListener('click', () => {
      kidsTimerPaused = true;
      document.getElementById('kids-rest-modal').classList.remove('open');
    });
    document.getElementById('btn-kids-checkin').addEventListener('click', () => {
      const today = todayStr();
      if (!state.checkins.includes(today)) {
        state.checkins.push(today);
        addXP(20);
        playDing();
        launchConfetti();
        const p = randomPraise();
        speakText(p.en, 0.82);
        saveState();
        renderKidsHome();
        showToast(`${p.cn} +20 星星`);
      } else {
        showToast('今天已经打过卡啦！');
      }
    });
    document.querySelectorAll('[data-kgame]').forEach((b) => {
      b.addEventListener('click', () => openKidsGame(b.getAttribute('data-kgame')));
    });
    document.getElementById('btn-kids-play-q').addEventListener('click', () => {
      if (kidsGameTarget) speakText(`Where is the ${kidsGameTarget.word}?`, 0.78);
    });
    document.getElementById('btn-kids-memory-reset').addEventListener('click', startKidsMemoryGame);
    document.getElementById('btn-kids-color-play').addEventListener('click', () => {
      if (kidsColorCur) speakText(`Find something ${kidsColorCur.colorEn}!`, 0.78);
    });

    // 通用录音跟读弹窗事件
    document.getElementById('btn-close-shadow').addEventListener('click', closeShadowRecorder);
    document.getElementById('btn-shadow-orig').addEventListener('click', () => speakText(shadowTargetEn, 0.92));
    document.getElementById('btn-shadow-slow').addEventListener('click', () => speakText(shadowTargetEn, 0.7));
    document.getElementById('btn-shadow-toggle').addEventListener('click', toggleShadowRecording);
    document.getElementById('btn-shadow-play-mine').addEventListener('click', playShadowMine);
    document.getElementById('btn-shadow-ab').addEventListener('click', playShadowABCompare);
    document.getElementById('btn-shadow-retry').addEventListener('click', () => {
      resetShadowUI('');
      toggleShadowRecording();
    });
    document.getElementById('btn-shadow-done').addEventListener('click', () => {
      if (shadowHasRecorded) {
        state.todayStats.speakDone = (state.todayStats.speakDone || 0) + 1;
        addXP(5);
        playDing();
        saveState();
        renderTodayHome();
        showToast('跟读打卡完成 +5 积分');
      }
      closeShadowRecorder();
    });

    // 点击弹窗遮罩空白处或按 Esc 键关闭
    document.querySelectorAll('.modal-backdrop').forEach((m) => {
      m.addEventListener('click', (e) => {
        if (e.target === m) {
          if (m.id === 'shadow-rec-modal') closeShadowRecorder();
          else m.classList.remove('open');
        }
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeShadowRecorder();
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
    });
  }

  // ================= iOS / iPadOS 彻底禁止双击放大与双指捏合缩放 =================
  (function preventIOSZoom() {
    const blockEvent = (e) => e.preventDefault();
    document.addEventListener('gesturestart', blockEvent, { passive: false });
    document.addEventListener('gesturechange', blockEvent, { passive: false });
    document.addEventListener('gestureend', blockEvent, { passive: false });

    document.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    }, { passive: false });

    document.addEventListener('touchmove', (e) => {
      if ((e.touches && e.touches.length > 1) || (typeof e.scale === 'number' && e.scale !== 1)) {
        e.preventDefault();
        return;
      }
      // 当页面本身一屏已装满无需滚动时，阻止 iOS Safari/PWA 橡皮筋上下回弹晃动
      const target = e.target;
      const inScrollable = target && target.closest && target.closest('.modal-sheet, .chat-box, .picker-grid, .sub-nav, textarea');
      if (!inScrollable && document.documentElement.scrollHeight <= window.innerHeight + 2) {
        e.preventDefault();
      }
    }, { passive: false });

    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
      const now = Date.now();
      const target = e.target;
      const isInteractive = target && target.closest && target.closest('button, a, input, textarea, select, label, [role="button"], .kid-card, .memory-card, .match-tile, .free-item');
      if (!isInteractive && now - lastTouchEnd <= 320) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });

    document.addEventListener('dblclick', (e) => {
      const target = e.target;
      if (!target || !target.closest || !target.closest('input, textarea')) {
        e.preventDefault();
      }
    }, { passive: false });
  })();

  // 启动
  applyThemeUI();
  bindAllEvents();
  applyUserModeUI();
  pullUsersDirectory().then(() => pullRemoteState(false));
})();
