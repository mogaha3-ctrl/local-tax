/* 3분 둘러보기 — 주소 뒤에 ?tour=1 을 붙이거나 머리글 "▶ 둘러보기"를 누르면 골키퍼가 핵심 기능을 차례로 안내합니다.
   화면 동작은 실제 버튼을 눌러서 보여 줍니다(판정 계산은 engine.js 그대로). */
(function () {
  const M = window.MASCOT, $ = (id) => document.getElementById(id);
  const click = (sel) => { const el = typeof sel === 'string' ? document.querySelector(sel) : sel; if (el) el.click(); };
  const closeAlert = () => { if (!$('alertOverlay').hidden) click('#alertAck'); if ($('toast')) $('toast').hidden = true; };
  const setVal = (id, v) => { const el = $(id); if (!el) return; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };

  // 단계: 보여 줄 곳(target), 골키퍼 표정(gk), 제목, 설명, 들어갈 때 할 일(run)
  const STEPS = [
    { gk: 'hero', title: '골든타임 키퍼, 골키퍼입니다!', text: '지방세 시스템에 장애·작업·해킹 위기가 닥쳤을 때 무엇을 언제 해야 하는지 알려 드려요. 3분 동안 핵심 기능을 차례로 직접 보여 드릴게요. (화면의 수치는 모두 시연용 가상 데이터입니다)',
      run: () => { closeAlert(); click('#nav-board'); click('#sc-normal'); closeAlert(); } },
    { target: '#verdict', gk: 'normal', title: '① 결론 한 문장 + 업무별 신호등', text: '전문가용 감시 화면을 "지금 괜찮은가?" 한 문장으로 바꿨어요. 간부도, 지자체 담당자도 3초 안에 상황을 압니다.',
      run: () => { click('#nav-board'); click('#sc-normal'); closeAlert(); } },
    { target: '.alert-card', gk: 'bad', title: '② 장애가 나면 먼저 알려요', text: '[장애 상황]을 누르면 경보창과 알림음이 바로 뜹니다. 같은 경보를 모두가 같은 순간에 봅니다. (실제 연동 전에는 시나리오로 시연)',
      run: () => { click('#nav-board'); click('#sc-out'); } },
    { target: '#boardGolden', gk: 'bad', title: '③ 골든타임 — 지금 할 일', text: '즉시 최초보고 → 10분 상황실 → 1시간 기자단 문자 → … → 12시간 위기경보까지, 매뉴얼의 보고 시점을 시계처럼 보여 줘요. 보고문 초안은 [복사] 한 번이면 됩니다.',
      run: () => { closeAlert(); } },
    { target: '#view-intake .say', gk: 'warn', title: '④ 말로 접수 — 한 문장이면 끝', text: '전화 받으며 적듯 "디도스 공격으로 위택스 전체가 30분째 접속이 안 됩니다"라고 쓰면, 발생 시각·서비스·원인·언론 여부를 읽어 접수 항목을 채워요. 외부 AI로 보내지 않습니다.',
      run: () => { click('#nav-intake'); click(document.querySelectorAll('#view-intake .say-ex')[2]); setTimeout(closeAlert, 60); } },
    { target: '#result', gk: 'bad', title: '⑤ 매뉴얼 기준 유형·등급 판정', text: '업무시간·서비스 종류·영향 범위를 따져 유형1~3과 장애 등급을 바로 판정해요. 같은 상황이면 언제나 같은 판정이 나오고, 못 읽은 항목은 "확인해 주세요"로 알려 줍니다.',
      run: () => { click('#nav-intake'); closeAlert(); } },
    { target: '#deadlinePanel', gk: 'normal', title: '⑥ 국민의 신고·납부기한 자동 계산', text: '복구 시각을 넣으면 지방세기본법 §24에 따라 새 기한을 계산해요. 예: 2026.10.2.(금) 복구 → 토·일·대체공휴일을 넘어 10.6.(화)가 새 기한.',
      run: () => { click('#nav-intake'); closeAlert(); setVal('f-recover', '2026-10-02T15:00'); } },
    { target: '#advResult', gk: 'threat', title: '⑦ 보안 권고문 자동 대조', text: '해킹 권고문 5건과 우리 자산 대장(가상)을 버전별로 비교해 "해당 / 해당 없음 / 확인 필요"로 나눠요. 버전을 모르면 추측하지 않고 "확인 필요"로 표시합니다.',
      run: () => { closeAlert(); click('#nav-advisory'); click('#adv-run'); setTimeout(closeAlert, 80); } },
    { target: '#drillPanel', gk: 'drill', title: '⑧ DDoS 합동 모의훈련', text: '[훈련 상황] 표시와 다른 알림음으로 실제 경보와 구분하고, 공격 → 탐지 → 차단 단계별 소요 시간을 기록해요. 훈련 기록은 다음 대응을 고치는 근거가 됩니다.',
      run: () => { closeAlert(); click('#nav-board'); click('#sc-drill'); } },
    { target: '#tvToggle', gk: 'hero', title: '⑨ TV 모드 — 상황실 벽걸이 화면', text: '사무실 TV에 크게 띄우고 키 1~7로 상황을 바꾸거나 A 키로 자동 순환해요. 모두가 같은 화면을 보며 대응합니다.',
      run: () => { closeAlert(); click('#nav-board'); click('#sc-normal'); closeAlert(); } },
    { gk: 'hero', title: '⑩ 이제 직접 눌러 보세요!', text: '판정은 규칙 엔진이, 최종 확인은 담당자가 합니다. 위쪽 상황 버튼 7개와 [장애 접수]의 "말로 접수"에 원하는 문장을 넣어 보세요. 둘러보기는 머리글 "▶ 둘러보기"로 언제든 다시 볼 수 있어요.',
      run: () => { closeAlert(); } },
  ];

  let i = -1, box = null, card = null, prevFocus = null;
  function build() {
    box = document.createElement('div'); box.className = 'tour-spot'; box.setAttribute('aria-hidden', 'true');
    card = document.createElement('div'); card.className = 'tour-card'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'false'); card.setAttribute('aria-labelledby', 'tourTitle');
    card.innerHTML = `<div class="tour-head"><span class="tour-gk" aria-hidden="true"></span><div class="tour-hd"><div class="tour-meta"><p class="tour-step"></p><span class="tour-dots" aria-hidden="true"></span></div><h2 id="tourTitle"></h2></div></div>
      <p class="tour-text" aria-live="polite"></p>
      <div class="tour-actions"><button type="button" data-t="end" class="tour-skip">끝내기</button><span></span>
      <button type="button" data-t="prev">이전</button><button type="button" data-t="next" class="primary">다음</button></div>`;
    document.body.append(box, card);
    card.addEventListener('click', (e) => { const t = e.target.closest('[data-t]'); if (!t) return; ({ prev: () => go(i - 1), next: () => go(i + 1), end: end })[t.dataset.t](); });
    document.addEventListener('keydown', onKey, true);
    addEventListener('resize', place); addEventListener('scroll', place, { passive: true });
  }
  function onKey(e) {
    if (i < 0) return;
    if (e.key === 'Escape') { e.stopPropagation(); end(); }
    else if (e.key === 'ArrowRight') go(i + 1);
    else if (e.key === 'ArrowLeft') go(i - 1);
  }
  function targetEl() { const s = STEPS[i]; if (!s || !s.target) return null; const el = document.querySelector(s.target); return el && el.getClientRects().length ? el : null; }
  function place() {
    if (i < 0) return;
    const el = targetEl(), pad = 8, vw = innerWidth, vh = innerHeight;
    const cr = card.getBoundingClientRect();
    if (!el) { box.style.cssText = 'left:50%;top:50%;width:0;height:0'; card.style.left = Math.max(12, (vw - cr.width) / 2) + 'px'; card.style.top = Math.max(12, (vh - cr.height) / 2) + 'px'; return; }
    const r = el.getBoundingClientRect();
    const top = Math.max(4, r.top - pad), h = Math.min(r.height + pad * 2, vh - top - 4);
    box.style.cssText = `left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${h}px`;
    // 카드: 대상 아래 → 위 → 화면 아래쪽 순으로 빈자리를 찾음
    let y = top + h + 12;
    if (y + cr.height > vh - 8) y = top - cr.height - 12;
    if (y < 8) y = vh - cr.height - 12;
    const x = Math.min(Math.max(12, r.left), vw - cr.width - 12);
    card.style.left = Math.max(12, x) + 'px'; card.style.top = Math.max(8, y) + 'px';
  }
  function go(n) {
    if (n < 0) return;
    if (n >= STEPS.length) return end();
    i = n; const s = STEPS[i];
    try { s.run && s.run(); } catch (e) { /* 둘러보기가 앱을 멈추지 않게 */ }
    card.querySelector('.tour-gk').innerHTML = M.svg(s.gk || 'hero', 56);
    card.querySelector('.tour-step').textContent = `3분 둘러보기 · ${i + 1}/${STEPS.length}`;
    card.querySelector('.tour-dots').innerHTML = STEPS.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('');
    card.querySelector('#tourTitle').textContent = s.title;
    card.querySelector('.tour-text').textContent = s.text;
    card.querySelector('[data-t="prev"]').disabled = i === 0;
    card.querySelector('[data-t="next"]').textContent = i === STEPS.length - 1 ? '둘러보기 끝 ✓' : '다음 ▶';
    document.body.classList.toggle('tour-alert', !!(s.target && s.target === '.alert-card'));
    // 대상이 화면에 보이도록 스크롤한 뒤 위치를 잡음(경보창·모션 대기)
    setTimeout(() => {
      const el = targetEl();
      if (el && s.target !== '.alert-card') {
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: el.offsetHeight > innerHeight * 0.55 ? 'start' : 'center' });
      }
      place(); setTimeout(place, 450);
      card.querySelector('[data-t="next"]').focus({ preventScroll: true });
    }, 120);
  }
  function start() {
    if (!box) build();
    prevFocus = document.activeElement;
    document.body.classList.add('touring'); box.hidden = false; card.hidden = false;
    $('tourBtn') && $('tourBtn').setAttribute('aria-pressed', 'true');
    go(0);
  }
  function end() {
    i = -1; closeAlert();
    document.body.classList.remove('touring', 'tour-alert');
    if (box) { box.hidden = true; card.hidden = true; }
    $('tourBtn') && $('tourBtn').setAttribute('aria-pressed', 'false');
    try { const u = new URL(location.href); if (u.searchParams.has('tour')) { u.searchParams.delete('tour'); history.replaceState(null, '', u); } } catch (e) {}
    if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
  }
  window.GT_TOUR = { start, end, steps: STEPS.length };
  if ($('tourBtn')) $('tourBtn').addEventListener('click', start);
  try { if (new URLSearchParams(location.search).get('tour') === '1') setTimeout(start, 300); } catch (e) {}
})();
