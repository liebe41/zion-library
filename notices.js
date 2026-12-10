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
    category: "동아리",
    pinned: false,
    date: "auto",
    title: "독서동아리 모집 및 1~3월 선정도서 안내",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            시온열린작은도서관의 독서동아리 회원을 모집합니다.<br>
            매월 2,4째주 화요일 정해진 책을 함께 읽고 만나 <br>
            즐거운 대화를 나누는 동아리입니다.<br>
            1~3월에 진행할 책은 아래 이미지를 참고해주세요.<br> 
            휴관중 활동 장소는 변동이 있으므로 문의 주세요.<br>
            재개관 후에는 모둠학습실에서 진행됩니다.<br>
          </p>

          <div class="notice-poster-wrap">
          <img
            src="./img/bookclub_1_3.jpg"
            alt="독서동아리 모집 및 1~3월 선정도서 안내"
            class="notice-poster-img"
          />
        </div>
        </article>
      </div>
    `
  },
  {
    category: "이벤트",
    pinned: false,
    date: "auto",
    title: "[부천시도서관] 연말 연체풀고 바로대출",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            12월 한달간 부천시 도서관에서 연체를 풀어주는 행사를 하고 있습니다.<br>
            저희 도서관은 현재 휴관중이라 자관 도서 대출은 되지 않지만 <br>
            <strong>상호대차로 타관도서 대출 및 반납은 가능하십니다.</strong><br>
            집에서 잠자고 있는 연체도서들을 반납해주시면 바로 대출중지가 해제되오니<br> 
            꼭! 이 기회에 반납하시고 2027년 독서 계획도 세워보아요!<br>
          </p>
          <ul class="notice-list">
            <li><strong>대상:</strong> 시립도서관 및 공립작은도서관</li>
            <li><strong>기간:</strong> 12. 1. ~ 12. 31.</li>
            <li><strong>내용:</strong> 연체중인 도서 반납하고 바로대출, 대출중지 회원도 바로 대출</li>
          </ul>
          <div class="notice-poster-wrap">
          <img
            src="./img/2026_1209_event.jpg"
            alt="2026 연말_연체풀고 바로대출"
            class="notice-poster-img"
          />
        </div>
        </article>
      </div>
    `
  },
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
          <br>
          <h3 class="notice-card-title">📚 대출 및 반납 일정 안내</h3>
          <ul class="notice-list">
            <li>자관 도서 대출과 열람실 사용은 중지됩니다.</li>
            <li>반납함 사용 및 직접 반납 모두 가능합니다.</li>
            <li>상호대차도서의 반납과 대출은 휴관 중에도 가능합니다.</li>
            <li>현재는 공사 준비기간으로 도서관(별관2층)으로 찾아오시면 됩니다. 실제 공사가 시작되면 별관 출입이 금지되며, 이용자분들의 편의를 고려하여 본관 1층에 임시 데스크를 마련할 예정입니다.</li>
          </ul>
           <br>
          <h3 class="warning-card-title">⚠️ 반납 시 필수 유의사항</h3>
          <p class="warning-card-text">
            "시온열린작은도서관"의 도서는 반드시 "시온열린작은도서관"으로 반납해주셔야 합니다.
          </p>
          <span class="warning-note">타관 반납 불가</span>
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
              ❄️ 12월 북큐레이션 바로가기<br>
            </button>
            
          </div>
        <div class="notice-poster-wrap">
          <img
            src="./img/closed_notice.jpg"
            alt="시온열린작은도서관 임시 휴관 안내"
            class="notice-poster-img"
          />
        </div>
        </article>
      </div>
    `
  }
];
