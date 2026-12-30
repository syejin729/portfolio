/* 오늘끼리 — Seed Dataset & Date Utilities
   Dynamic dates relative to the visitor's local day so "오늘 / 내일 / 이번 주말" filters always work naturally.
*/
(function (global) {
  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function addDays(base, days) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
    return d;
  }

  function toISO(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function getUpcomingSaturday(base) {
    const day = base.getDay(); // 0=Sun .. 6=Sat
    if (day === 6) return addDays(base, 0);
    if (day === 0) return addDays(base, 6);
    return addDays(base, 6 - day);
  }

  function formatKoreanDate(isoDate) {
    if (!isoDate) return '일정 미정';
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const todayIso = toISO(new Date());
    const tomorrowIso = toISO(addDays(new Date(), 1));
    if (isoDate === todayIso) return `오늘 (${weekdays[dt.getDay()]})`;
    if (isoDate === tomorrowIso) return `내일 (${weekdays[dt.getDay()]})`;
    return `${m}.${d} (${weekdays[dt.getDay()]})`;
  }

  const CATEGORY_META = {
    '산책': { image: './assets/walk.jpg', fallback: './assets/meetup-walk-sample.png', bg: '#EEF4FF', fg: '#385AD7' },
    '전시·문화': { image: './assets/gallery.jpg', fallback: './assets/meetup-gallery-sample.png', bg: '#F4F0FF', fg: '#6042C8' },
    '보드게임': { image: './assets/boardgame.jpg', fallback: './assets/meetup-gallery-sample.png', bg: '#FFF4E7', fg: '#A85700' },
    '독서': { image: './assets/reading.jpg', fallback: './assets/meetup-walk-sample.png', bg: '#EBF7F1', fg: '#157A5A' },
    '운동': { image: './assets/fitness.jpg', fallback: './assets/meetup-walk-sample.png', bg: '#EAF5FA', fg: '#13688C' },
    '창작': { image: './assets/craft.jpg', fallback: './assets/meetup-gallery-sample.png', bg: '#FCF0F4', fg: '#AA355C' }
  };

  const CATEGORIES = ['산책', '전시·문화', '보드게임', '독서', '운동', '창작'];
  const REGIONS = ['전체', '한강·여의도', '성수·서울숲', '삼청·종로', '홍대·합정', '강남·역삼'];

  function createInitialState() {
    const now = new Date();
    const todayIso = toISO(now);
    const tomorrowIso = toISO(addDays(now, 1));
    const sat = getUpcomingSaturday(now);
    const satIso = toISO(sat);
    const sunIso = toISO(addDays(sat, 1));
    const prevIso = toISO(addDays(now, -3));

    const meetups = [
      {
        id: 'm-walk',
        title: '주말 산책 함께하기',
        category: '산책',
        subtitle: '한강 노을을 따라 함께 걷고 가볍게 이야기 나눠요.',
        date: satIso,
        time: '16:30',
        region: '한강·여의도',
        location: '여의나루역 2번 출구 앞',
        locationDetail: '출구 나오자마자 왼쪽 편의점 앞 벤치에서 모여요.',
        fee: '무료',
        capacity: 6,
        confirmedCount: 4,
        status: 'recruiting',
        style: '활동 중심',
        beginnerFriendly: true,
        tags: ['활동 중심', '초보자 가능', '소규모'],
        preparation: '편한 운동화, 가벼운 겉옷, 개인 물',
        condition: '처음 오시는 분도 편하게 참여 가능해요.',
        cancelPolicy: '시작 3시간 전까지 자유롭게 변경·취소할 수 있어요.',
        hostName: '지수',
        hostIntro: '매주 한강 코스를 걷는 호스트',
        isHostedByMe: true,
        image: './assets/walk.jpg',
        ticketCode: 'TK-1042',
        notice: '노을 시간대라 바람이 불 수 있어요. 가벼운 겉옷 챙겨오세요!',
        description: '무리하지 않는 속도로 60분 정도 걷고, 근처 카페에서 원하시는 분만 가볍게 커피 한잔하는 편안한 모임이에요.'
      },
      {
        id: 'm-gallery',
        title: '전시 같이 보기',
        category: '전시·문화',
        subtitle: '조용히 전시를 감상한 뒤 인상 깊었던 작품 이야기를 나눠요.',
        date: satIso,
        time: '14:00',
        region: '삼청·종로',
        location: '국립현대미술관 서울관 로비',
        locationDetail: '1층 안내 데스크 오른쪽 기둥 앞에서 만나요.',
        fee: '12,000원 (티켓 별도)',
        capacity: 5,
        confirmedCount: 3,
        status: 'recruiting',
        style: '감상·대화 중심',
        beginnerFriendly: true,
        tags: ['활동 중심', '초보자 가능', '조용한 분위기'],
        preparation: '전시 예매 확인, 편한 신발',
        condition: '미술 지식이 없어도 자유롭게 감상을 나누면 됩니다.',
        cancelPolicy: '당일 취소 시 사전 메시지로 꼭 알려주세요.',
        hostName: '민재',
        hostIntro: '주말마다 전시를 기록하는 큐레이션 애호가',
        isHostedByMe: false,
        image: './assets/gallery.jpg',
        ticketCode: 'TK-2081',
        notice: '오후 2시 정각 입장 예정이에요. 10분 전까지 로비로 와주세요.',
        description: '각자 속도에 맞춰 전시를 관람하고, 1시간 뒤 로비에 다시 모여 가장 마음에 남았던 한 장면을 이야기해요.'
      },
      {
        id: 'm-boardgame',
        title: '보드게임 모임',
        category: '보드게임',
        subtitle: '가벼운 파티 게임부터 전략 게임까지 초보자도 쉽게 즐겨요.',
        date: sunIso,
        time: '15:00',
        region: '홍대·합정',
        location: '합정역 5번 출구 보드카페',
        locationDetail: '합정동 3층 예약석으로 바로 올라오시면 돼요.',
        fee: '8,000원 (음료 1잔 포함)',
        capacity: 4,
        confirmedCount: 4,
        status: 'closed',
        style: '활동 중심',
        beginnerFriendly: true,
        tags: ['활동 중심', '룰 설명 제공', '정원 마감'],
        preparation: '가벼운 마음만 챙겨오세요.',
        condition: '룰을 몰라도 호스트가 처음부터 친절하게 설명해요.',
        cancelPolicy: '시작 1일 전까지 무료 취소 가능해요.',
        hostName: '현우',
        hostIntro: '주말마다 보드게임을 여는 룰 마스터',
        isHostedByMe: false,
        image: './assets/boardgame.jpg',
        ticketCode: 'TK-3115',
        notice: '정원이 마감되었습니다. 취소 자리 발생 시 대기 순서대로 안내해요.',
        description: '어색함 없이 금방 웃게 되는 3~4인 추천 게임 위주로 2시간 반 동안 함께 즐겨요.'
      },
      {
        id: 'm-reading',
        title: '조용한 저녁 독서 모임',
        category: '독서',
        subtitle: '각자 가져온 책을 1시간 집중해 읽고 한 문장을 나눠요.',
        date: todayIso,
        time: '19:30',
        region: '성수·서울숲',
        location: '성수 독립서점 라운지',
        locationDetail: '서점 안쪽 큰 우드 테이블에 모여 있어요.',
        fee: '5,000원 (드립커피 포함)',
        capacity: 6,
        confirmedCount: 3,
        status: 'recruiting',
        style: '고요한 집중',
        beginnerFriendly: true,
        tags: ['고요한 집중', '초보자 가능', '평일 저녁'],
        preparation: '읽고 싶은 책 1권, 필기구(선택)',
        condition: '책을 다 읽지 않아도 전혀 괜찮아요.',
        cancelPolicy: '시작 2시간 전까지 변경·취소 가능해요.',
        hostName: '수빈',
        hostIntro: '퇴근 후 동네 서점을 찾는 독서가',
        isHostedByMe: false,
        image: './assets/reading.jpg',
        ticketCode: 'TK-4029',
        notice: '조용히 집중하는 시간을 먼저 가진 뒤 20분 정도 짧게 이야기를 나눠요.',
        description: '퇴근 후 스마트폰을 잠시 내려두고, 따뜻한 커피 한 잔과 함께 온전히 내 책에 몰입하는 시간입니다.'
      },
      {
        id: 'm-fitness',
        title: '서울숲 아침 러닝',
        category: '운동',
        subtitle: '천천히 5km 가볍게 달리고 상쾌하게 하루를 시작해요.',
        date: tomorrowIso,
        time: '08:00',
        region: '성수·서울숲',
        location: '서울숲역 3번 출구 광장',
        locationDetail: '파란색 스트레칭 매트가 있는 쪽에서 만나요.',
        fee: '무료',
        capacity: 8,
        confirmedCount: 5,
        status: 'recruiting',
        style: '활동 중심',
        beginnerFriendly: true,
        tags: ['활동 중심', '초보 페이스', '아침 모임'],
        preparation: '러닝화, 운동복, 개인 물통',
        condition: '걷기 섞어 뛰기 페이스(7:00~7:30/km)로 진행해요.',
        cancelPolicy: '우천 시 당일 아침 7시에 공지로 안내해요.',
        hostName: '도윤',
        hostIntro: '서울숲에서 3년째 모닝 러닝을 이끄는 리더',
        isHostedByMe: false,
        image: './assets/fitness.jpg',
        ticketCode: 'TK-5190',
        notice: '준비운동 후 출발합니다. 5분 전까지 광장에 도착해 주세요.',
        description: '기록 경쟁 없이 서로 페이스에 맞춰 달리고, 끝난 뒤 10분 함께 스트레칭하며 마무리해요.'
      },
      {
        id: 'm-craft',
        title: '주말 도자기 머그 만들기',
        category: '창작',
        subtitle: '손으로 흙을 빚어 나만의 작은 머그컵을 완성해요.',
        date: sunIso,
        time: '13:30',
        region: '강남·역삼',
        location: '역삼 햇살 도예 공방',
        locationDetail: '지하철 1번 출구 도보 5분, 2층 유리문 공방',
        fee: '28,000원 (가마 소성 포함)',
        capacity: 4,
        confirmedCount: 2,
        status: 'recruiting',
        style: '체험 중심',
        beginnerFriendly: true,
        tags: ['체험 중심', '초보자 가능', '결과물 수령'],
        preparation: '앞치마와 도구는 모두 공방에서 제공해요.',
        condition: '손톱이 너무 길면 작업이 조금 불편할 수 있어요.',
        cancelPolicy: '재료 준비로 인해 2일 전까지 취소 가능해요.',
        hostName: '예림',
        hostIntro: '일상 속 작은 그릇을 빚는 도예가',
        isHostedByMe: false,
        image: './assets/craft.jpg',
        ticketCode: 'TK-6034',
        notice: '완성품은 약 2주 뒤 소성 완료 후 공방에서 픽업하거나 택배 발송돼요.',
        description: '흙 만지는 감각에 집중하며 2시간 동안 조용히 창작의 즐거움을 느껴보는 원데이 모임이에요.'
      },
      {
        id: 'm-past-walk',
        title: '성수 골목 필름 산책',
        category: '산책',
        subtitle: '오래된 골목과 빛을 담으며 천천히 걸었던 주말 모임.',
        date: prevIso,
        time: '15:00',
        region: '성수·서울숲',
        location: '뚝섬역 8번 출구',
        locationDetail: '서울숲 방면 골목길 입구',
        fee: '무료',
        capacity: 5,
        confirmedCount: 5,
        status: 'completed',
        style: '활동 중심',
        beginnerFriendly: true,
        tags: ['활동 중심', '사진 기록', '참여 완료'],
        preparation: '스마트폰 또는 필름 카메라',
        condition: '가볍게 걷고 찍는 분위기예요.',
        cancelPolicy: '종료된 모임입니다.',
        hostName: '서연',
        hostIntro: '서울 골목을 기록하는 산책 호스트',
        isHostedByMe: false,
        image: './assets/walk.jpg',
        ticketCode: 'TK-0912',
        notice: '함께 걸어주셔서 감사해요! 사진은 천천히 공유해 주세요.',
        description: '햇살이 좋았던 오후, 성수 골목의 작은 간판들과 나무 그림자를 함께 기록한 모임이에요.'
      }
    ];

    // User's participation statuses
    // 'm-walk': confirmed (so S06 확정, S07 채팅 목록, S08 대화, S09 티켓 all work immediately!)
    // 'm-gallery': pending (matches wireframe S06 신청 현황!)
    // 'm-past-walk': completed (so S06 참여 완료 -> S10 모임 종료 works immediately!)
    const applications = {
      'm-walk': {
        status: 'confirmed',
        note: '가볍게 한강 걷고 싶어서 신청해요!',
        appliedAt: '2시간 전'
      },
      'm-gallery': {
        status: 'pending',
        note: '전시 혼자 보려다 함께 보면 좋을 것 같아 신청합니다.',
        appliedAt: '방금 전'
      },
      'm-past-walk': {
        status: 'completed',
        note: '오랜만에 골목 산책 기대됩니다.',
        appliedAt: '4일 전',
        wrapupStatus: null
      }
    };

    // Host applicant queue (for S12 모임 관리)
    const hostApplicants = {
      'm-walk': [
        { id: 'a-1', name: '김하늘', intro: '러닝·산책 좋아하는 직장인', note: '노을 보며 천천히 걷고 싶어요!', status: 'pending', time: '14분 전' },
        { id: 'a-2', name: '박준서', intro: '여의도 근처 거주', note: '처음 참여하는데 잘 부탁드립니다.', status: 'pending', time: '1시간 전' },
        { id: 'a-3', name: '이소율', intro: '주말 산책 애호가', note: '가벼운 마음으로 참여할게요!', status: 'confirmed', time: '어제' }
      ]
    };

    // Confirmed chat threads (for S07 & S08)
    const chats = {
      'm-walk': {
        unread: 1,
        messages: [
          {
            id: 'msg-1',
            sender: '운영자 지수',
            isHost: true,
            isMe: false,
            text: '안녕하세요! 모임에 참여해 주셔서 감사합니다.',
            time: '오후 2:10'
          },
          {
            id: 'msg-2',
            sender: '나',
            isMe: true,
            text: '네, 확인했어요! 토요일에 뵙겠습니다.',
            time: '오후 2:14'
          },
          {
            id: 'msg-3',
            sender: '운영자 지수',
            isHost: true,
            isMe: false,
            text: '준비물은 편한 운동화와 가벼운 겉옷 정도만 챙겨오세요 :)',
            time: '오후 2:18'
          }
        ]
      }
    };

    // Reconnection participants (for S10 모임 종료)
    const pastParticipants = {
      'm-past-walk': [
        { id: 'p-1', name: '서연 (운영자)', role: '성수 골목 안내', connected: false },
        { id: 'p-2', name: '정우', role: '필름 카메라 촬영', connected: false },
        { id: 'p-3', name: '다은', role: '전시·산책 관심', connected: false }
      ]
    };

    return {
      meetups,
      applications,
      hostApplicants,
      chats,
      pastParticipants,
      ui: {
        currentScreen: 's01',
        history: [],
        selectedMeetupId: 'm-walk',
        activeMyTab: 'upcoming',
        homeDateFilter: 'weekend',
        homeCustomDate: '',
        homeCategoryFilter: '',
        exploreQuery: '',
        exploreDate: 'all',
        exploreCustomDate: '',
        exploreRegion: '전체',
        exploreCategory: '전체'
      }
    };
  }

  global.TODAYKKIRI_DATA = {
    CATEGORIES,
    REGIONS,
    CATEGORY_META,
    toISO,
    addDays,
    getUpcomingSaturday,
    formatKoreanDate,
    createInitialState
  };
})(window);
