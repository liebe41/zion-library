/**
 * =========================================================================
 *  [새 공지사항 추가 방법]
 *  필독 공지 아래(또는 NOTICES 맨 위)에 아래 형식의 덩어리를 복사해 넣으세요.
 *
 *  {
 *    category: "프로그램",
 *    pinned: false,
 *    isNew: true, // true 이면 제목 옆에 빨간색 '★ NEW' 배지 표시 (끄려면 false)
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
    category: "이벤트",
    pinned: false,
    isNew: true,
    date: "2026.12.31",
    title: "[새해맞이 이벤트] 책 속에서 찾은 새해 행운! 신년운 뽑기 & 작은 선물",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            새해를 맞아 시온열린작은도서관에서 <strong>책 속에서 찾은 새해 행운! 신년운 뽑기 &amp; 작은 선물 이벤트</strong>를 진행합니다.<br>
            <strong style="color:#dc2626;">2027년 1월 4일부터 선착순 100명</strong>을 대상으로 진행되며, <strong>대출 · 반납 · 상호대차</strong> 이용객 모두 참여 가능합니다!
          </p>
          <ul class="notice-list">
            <li><strong>기간:</strong> 2027.01.04 ~ 선착순 100명 소진 시까지</li>
            <li><strong>대상:</strong> 도서 대출 · 반납 · 상호대차 이용객 누구나</li>
            <li><strong>장소:</strong> 시온열린 임시 도서관 (시온고 본관 1층 미래성장소)</li>
            <li><strong>참여 방법:</strong><br>
              1) 도서관 이용 (도서 대출 · 반납 · 상호대차)<br>
              2) 기계 돌려 뽑기 (기계를 돌려 신년운 뽑기)<br>
              3) 작은 선물 받기 (글귀와 어울리는 작은 선물 증정)
            </li>
            <li><strong>선물 안내:</strong> 사탕 · 비타민 · 필기구 · 핫팩 · 책갈피 등 '작은 선물' 증정 <span style="font-size: 13.5px; color: #64748b;">(소진 시 마감)</span></li>
            <li><strong>문의:</strong> 시온열린작은도서관 (032-340-0194)</li>
          </ul>
          <div class="contact-buttons" style="margin: 14px 0 4px;">
            <button
              type="button"
              class="btn-contact-secondary"
              onclick="activateTab('map')"
            >
              📍 시온열린 임시도서관 오는 길
            </button>
            <a
              href="https://alpasq.bcl.go.kr/search/keyword/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-contact-primary"
            >
              🔍 부천시립도서관 도서 검색 ↗
            </a>
          </div>
          <div class="notice-poster-wrap">
            <img
              src="./img/newyear_event_2027.jpg"
              alt="2027 새해맞이 도서관 이벤트 - 책 속에서 찾은 새해 행운! 신년운 뽑기 및 작은 선물 이벤트"
              class="notice-poster-img"
            />
          </div>
        </article>
      </div>
    `
  },
  {
    category: "알림",
    pinned: false,
    isNew: true,
    date: "2026.12.30",
    title: "[2027년 1월 북큐레이션] 영상 말고 활자로 배웁니다: 뜻밖의 스킬 도감",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 12px; word-break: keep-all;">
            새해를 맞아 시온열린작은도서관 <strong>2027년 1월 북큐레이션</strong>을 오픈합니다.<br>
            짧은 영상 대신 책장을 넘기며 차근차근 내 것으로 만드는 <strong>뜻밖의 스킬 도서 26권</strong>을 만나보세요!
          </p>
          <ul class="notice-list">
            <li><strong>주제:</strong> 영상 말고 활자로 배웁니다 — 뜻밖의 스킬 도감 (스포츠·공예·예술·마술·암호·생존 등)</li>
            <li><strong>구성:</strong> 일반·청소년 16권 / 어린이 10권 (총 26권)</li>
            <li><strong>이용 방법:</strong> 각 도서의 검색 버튼으로 부천시립도서관 소장 현황 확인 및 상호대차 신청 가능</li>
          </ul>
          <div class="contact-buttons" style="margin-top: 14px;">
            <a
              href="./curations/2027_1.html"
              class="btn-contact-primary"
            >
              🎲 1월 북큐레이션 보러가기 →
            </a>
            <button
              type="button"
              class="btn-contact-secondary"
              onclick="activateTab('curation')"
            >
              📚 전체 큐레이션 보기
            </button>
          </div>
          <div class="notice-poster-wrap">
            <img
              src="./img/curation_2027_01.jpg"
              alt="2027년 1월 북큐레이션 - 영상 말고 활자로 배웁니다: 뜻밖의 스킬 도감"
              class="notice-poster-img"
            />
          </div>
        </article>
      </div>
    `
  },
  {
    category: "프로그램",
    pinned: false,
    isNew: false,
    date: "2026.12.23",
    title: "[겨울방학 재능기부] 초등 3~6학년 인기 보드게임 교실 모집",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            시온열린작은도서관에서 겨울방학 재능기부 프로그램으로 보드게임 교실을 엽니다.<br>
            현재 휴관 중으로 임시 도서관으로 운영 중인 본관은 공간이 협소합니다.<br>
            <strong style="color:#dc2626;">보호자분 없이 혼자서 참여 가능한 어린이만 신청 부탁드립니다.</strong>
          </p>
          <ul class="notice-list">
            <li><strong>일시:</strong> 1월 11일(월) ~ 1월 15일(금) 오후 3:30 ~ 5:00</li>
            <li><strong>대상:</strong> 초등 3~6학년 (정원 8명, 선착순 온라인 신청)</li>
            <li><strong>장소:</strong> 시온열린작은도서관 임시도서관 (본관 1층 미래성장소)</li>
            <li><strong>예정 보드게임:</strong> 캔트스탑, 포션폭발, 점박이, 해녀, 기즈모, 커피러쉬, 컨트롤브이, 캣 레이디, 더 마인드, 케미술사<br>
            <span style="font-size: 13.5px; color: #64748b;">※ 참여 인원 및 연령 등 상황에 따라 게임의 종류는 변경될 수 있습니다.</span></li>
            <li><strong>문의:</strong> 032-340-0194</li>
          </ul>
          <p style="margin: 14px 0 12px; font-weight: 700; color: #0f172a; word-break: keep-all;">
            ※ 신청은 <strong style="color:#dc2626;">12/28(월) 오전 9시부터</strong> 가능합니다^^
          </p>
          <div class="contact-buttons" style="margin-bottom: 16px;">
            <a
              href="https://www.bcl.go.kr/site/reservation/lecture/lectureDetail?reservegroupid=30&menuid=019003001001002&reserveorganization=&lecturetarget=&submode=&ingtypeselect=P&reserveprogramid=L&lecturecategoryidselect=&searchtext=&searchselect=&termselect=&periodselect=2026&monthchoice=12&pagesize=10&currentpage=1&lectureid=8389&reserveprogramid=L"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-contact-primary"
            >
              🎲 강좌 신청 페이지 ↗
            </a>
            <button
              type="button"
              class="btn-contact-secondary"
              onclick="activateTab('map')"
            >
              📍 시온열린 임시도서관 오는 길
            </button>
          </div>
          <div class="notice-poster-wrap">
            <img
              src="./img/boardgame.png"
              alt="재능기부 겨울방학 프로그램 초등 3~6학년 보드게임 교실 안내"
              class="notice-poster-img"
            />
          </div>
        </article>
      </div>
    `
  },

  {
    category: "알림",
    pinned: true,
    isNew: false,
    date: "2026.12.16",
    title: "휴관에 따른 임시 도서관(본관 1층 미래성장소) 운영 안내",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
          안녕하세요, 시온열린작은도서관입니다.<br>
          휴관 중 본관 1층 '미래성장소'에서 임시 도서관을 운영합니다.<br>
          방문 시 아래 내용과 첨부된 약도를 참고해 주시기 바랍니다.<br>
          <ul class="notice-list">
          <li><strong>임시 운영 위치:</strong> 본관 1층 미래성장소 </li>
          <li><strong>출입구 안내 (필독):</strong> 이번 주(12/14~12/18)는 학생 시험 기간으로 <br>
          '1층으로 바로 가는 현관' 이용이 불가합니다.<br>
          <strong style="color:#dc2626;">중앙현관으로 들어오신 후, 계단을 이용해 한 층 아래(1층)로 내려와 왼쪽</strong>으로 오시면 됩니다.</li>
          <li><strong>이용 가능 서비스:</strong> 우리 도서 반납, 상호대차 대출·반납, 독서 문화 프로그램 참여 등</li> 
          </ui>    
      문의: 032-340-0194<br>
      공사 기간 동안 이용에 불편을 드려 죄송하며, 너른 양해 부탁드립니다.<br>
      감사합니다.<br>
          </p>

          <div class="notice-poster-wrap">
          <img
            src="./img/move2_lib.png"
            alt="임시 도서관(본관 1층 미래성장소) 운영 안내"
            class="notice-poster-img"
          />
        </div>
        </article>
      </div>
    `
  },
  {
    category: "동아리",
    pinned: false,
    isNew: false,
    date: "2026.12.10",
    title: "독서동아리 모집 및 1~3월 선정도서 안내",
    content: `
      <div class="notice-detail-stack">
        <article class="notice-card">
          <p style="margin: 0 0 14px; word-break: keep-all;">
            시온열린작은도서관의 독서동아리 회원을 모집합니다.<br>
            매월 2,4째주 목요일 정해진 책을 함께 읽고 만나 <br>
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
    isNew: false,
    date: "2026.12.02",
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
    category: "알림",
    pinned: false,
    isNew: false,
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
