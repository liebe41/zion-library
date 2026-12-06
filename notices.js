/**
 * =========================================================================
 *  [새 공지사항 추가 방법]
 *  필독 공지 아래(또는 NOTICES 맨 위)에 아래 형식의 덩어리를 복사해 넣으세요.
 *
 *  {
 *    category: "프로그램",
 *    pinned: false,
 *    date: "2026.12.10",
 *    title: "새 공지 제목을 입력하세요",
 *    content: `
 *      <div class="notice-detail-stack">
 *        <article class="notice-card">
 *          <ul class="notice-list">
 *            <li>일반 안내 문장입니다.</li>
 *            <li><strong>진하게 강조할 문장</strong>입니다.</li>
 *            <li><strong style="color:#dc2626;">빨간색으로 강조할 단어</strong>도 넣을 수 있습니다.</li>
 *          </ul>
 *        </article>
 *      </div>
 *    `
 *  },
 * =========================================================================
 */

const NOTICES = [
  {
    category: "휴관/운영",
    pinned: true,
    date: "2026.12.01",
    title: "별관 시설 공사에 따른 임시 휴관 및 대출·반납 안내",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <h3 class="notice-card-title">📢 임시 휴관 안내</h3>
          <ul class="notice-list">
            <li><strong>2026.12.01 ~ 2027.03.31</strong> 별관 시설 공사로 임시 휴관합니다.</li>
            <li>휴관 기간 및 제공되는 서비스는 공사일정에 따라 변경될 수 있습니다.</li>
          </ul>
        </article>

        <article class="notice-card">
          <h3 class="notice-card-title">📚 대출 및 반납 일정 안내</h3>
          <ul class="notice-list">
            <li>자관 도서 대출과 열람실 사용은 중지됩니다.</li>
            <li>반납함 사용 및 직접 반납 모두 가능합니다.</li>
            <li>상호대차도서의 반납과 대출은 휴관 중에도 가능합니다.</li>
            <li>현재는 공사 준비기간으로 도서관(별관2층)으로 찾아오시면 됩니다. 실제 공사가 시작되면 별관 출입이 금지되며, 이용자분들의 편의를 고려하여 본관 1층에 임시 데스크를 마련할 예정입니다.</li>
          </ul>
        </article>

        <div class="notice-poster-wrap">
          <img
            src="./img/closed_notice.jpg"
            alt="시온열린작은도서관 임시 휴관 안내"
            class="notice-poster-img"
          />
        </div>

        <article class="warning-card" role="alert">
          <h3 class="warning-card-title">⚠️ 반납 시 필수 유의사항</h3>
          <p class="warning-card-text">
            "시온열린작은도서관"의 도서는 반드시 "시온열린작은도서관"으로 반납해주셔야 합니다.
          </p>
          <span class="warning-note">타관 반납 불가</span>
        </article>

        <article class="notice-card">
          <h3 class="notice-card-title">📞 문의 및 도서 검색</h3>
          <p class="contact-desc">
            기타 문의 사항은 <strong>032-340-0194</strong>로 연락주세요.
          </p>
          <div class="contact-buttons">
            <a
              href="https://alpasq.bcl.go.kr/search/keyword/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-contact-primary"
            >
              🔍 부천시립도서관 도서 검색 ↗
            </a>
            <button
              type="button"
              class="btn-contact-secondary"
              onclick="activateTab('december')"
            >
              ❄️ 12월 북큐레이션 바로가기
            </button>
          </div>
        </article>
      </div>
    `
  },
  {
    category: "프로그램",
    pinned: false,
    date: "2026.12.06",
    title: "겨울방학 온라인 특강 '나니아 연대기 함께 읽기' 참여 안내",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            겨울방학을 맞아 판타지 고전 《나니아 연대기》를 함께 읽고 이야기를 나누는 온라인 특강을 준비했습니다.
          </p>
          <ul class="notice-list">
            <li><strong>진행 기간:</strong> 2027년 1월 ~ 2월 (비대면 온라인 진행)</li>
            <li><strong>대상:</strong> 초등 고학년 및 중고등학생</li>
            <li><strong>주요 활동:</strong> 작품 속 상징과 배경 이야기 탐구, 나만의 판타지 세계관 만들기</li>
          </ul>
          <p style="margin: 14px 0 0; font-weight: 600; color: #0f172a; word-break: keep-all;">
            추운 겨울, 따뜻한 방 안에서 나니아의 세계로 함께 떠나보세요!
          </p>
        </article>
      </div>
    `
  }
];
