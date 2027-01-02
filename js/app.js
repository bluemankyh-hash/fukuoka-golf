{
const $=i=>document.getElementById(i),J=id=>'https://golf-jalan.net/'+id+'/',R=id=>'https://booking.gora.golf.rakuten.co.jp/guide/disp/c_id/'+id,K=id=>'https://www.okinawaobaksa.com/golf_japan/detail/?company_id='+id,Q=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const DIR=(a,b)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a)+'&destination='+encodeURIComponent(b);
const APT='福岡空港 国際線ターミナル';
// 이름, 일본어, 분, 평일, 주말, 평점, 홀, 특징, 자란, 라쿠텐, 한국어
const C=[
['hisayama','히사야마 CC','久山カントリー倶楽部',25,8980,13980,4.0,18,'공항에서 가장 가까움','gc02334',400038],
['dazaifu','다자이후 GC','太宰府ゴルフ倶楽部',30,11500,17000,4.7,18,'평점 최고','gc02327',400031],
['chikushino','치쿠시노 CC','筑紫野カントリークラブ',30,9980,14500,4.0,18,'구릉 코스','gc02324'],
['saitozaki','사이토자키 시사이드 CC','西戸崎シーサイドカントリークラブ',35,12060,19500,0,18,'바다 전망','',400020,'','취소료 3일 전부터 1인 1,000엔, 주말 2,000엔'],
['central','센트럴 후쿠오카 GC','セントラル福岡ゴルフ倶楽部',40,7790,9990,3.7,18,'연못 넘기는 16번 홀','gc02322',400028,'central','취소료 1주 전부터 평일 4,000엔, 주말 8,000엔'],
['daihakata','다이하카타 CC','大博多カントリー倶楽部',40,8400,12000,3.8,27,'27홀','gc02332',0,'golf_daihakata'],
['kokusai','후쿠오카 국제 CC','福岡国際カントリークラブ',40,8500,12990,4.1,36,'여자 프로대회 개최','gc02326',400040,'golf_fukuokakokusai'],
['uchino','JR 우치노 CC','JR内野カントリークラブ',40,11000,17600,4.3,18,'해발 200m 고원','gc02345'],
['nijo','니조 CC','二丈カントリークラブ',50,6990,10990,3.6,18,'전 홀 바다 전망','gc02350',400037,'nijo_golf','취소료 평일 4,000엔, 주말 8,000엔'],
['moonlake','문레이크 쿠라테','ムーンレイクゴルフクラブ 鞍手コース',50,7490,9990,3.3,27,'연못 많은 27홀','gc02339',0,'golf_moonlakekurate'],
['ryuo','사츠키 류오','皐月ゴルフ倶楽部 竜王コース',50,5400,6600,3.4,18,'최저가, 샤워만 가능','gc02318',400005,'golf_satsukiryuo'],
['kaho','카호 GC','かほゴルフクラブ',60,6990,9990,3.5,18,'후반 숲 코스','gc02347',400017,'kaho_golf']
].map(([id,n,j,min,wd,we,star,h,f,ja,ra,ko,x])=>({id,n,j,min,wd,we,star,h,f,ja,ra,ko,x}));
const X={
hisayama:['파 70, 1964년 개장','전반은 평탄해 편하게 치고, 후반은 기복이 있어 정확도가 중요. 그린은 고려잔디. 욕장 있음',['8번 파3: 연못을 넘기고 바람 주의','10번: 연못을 넘기는 티샷, 2단 그린','18번: 내리막 왼쪽 도그레그, 오른쪽이 안전'],'092-976-0222','JR 사사구리역에서 택시 10~15분'],
dazaifu:['1966년 개장','적당한 기복의 어려운 코스. 고려잔디 그린. 욕장, 사우나, 220야드 연습장',['2번: 양쪽 OB, 그린이 안 보이는 홀','15번: 계곡 넘기기','16번: 큰 연못 넘기기, 그린 오른쪽 앞 깊은 벙커'],'092-922-5231','니시테츠 다자이후역에서 택시','일본어 가능한 동반자 필수. 해외 전화번호는 거절될 수 있음. 취소료 7일 전부터 1조 4,000엔, 주말 12,000엔'],
chikushino:['1974년 개장','완만한 구릉에 페어웨이가 넓은 편. 캐디 또는 셀프 선택. 200야드 연습장',['1번: 급한 내리막 출발','3번, 8번: 연못 넘기기','11번: 그린 옆으로 긴 연못','13번: 좌우로 꺾이는 좁은 홀'],'092-926-1661','','취소료 3일 전 낮 12시 이후 1인 3,000엔'],
saitozaki:['파 72, 6,506야드','바다 옆 평탄한 코스. 벤트잔디 원그린. 매월 둘째 월요일 휴장',['6번, 12번: 니어핀 추천 홀','8번, 17번: 롱드라이브 추천 홀'],'092-603-0677','JR 사이토자키역에서 택시 5분, 예약하면 클럽버스'],
central:['파 72, 6,490야드, 1975년 개장','로버트 본 헤기·브루스 데블린 설계. 비교적 평평하고 공략이 필요한 코스. 욕장 이용 가능. 렌탈클럽 3,300엔, 신발 1,650엔',['16번: 연못을 넘기는 대표 홀'],'092-926-3551','니시테츠 아사쿠라가이도역에서 택시'],
daihakata:['27홀, 1971년 개장','히노키: 길고 벙커와 기복이 많아 어려움. 마츠: 평탄하지만 연못이 많음. 스기: 가장 짧고 변화가 많음. 욕장 있음',['9번: 티 앞 200m부터 그린 앞까지 연못'],'092-952-3811',''],
kokusai:['36홀, 13,354야드','나나마타와 나카야마 두 코스. 경치가 좋고 공략이 필요한 구릉 코스',['나나마타 5번: 160야드 지점 연못, 왼쪽 공략','나카야마 8번: 완만한 오르막, 그린 기복 주의','나카야마 15번: 왼쪽 전체 OB'],'0940-32-3544',''],
uchino:['파 72, 7,066야드, 1992년 개장','해발 200m의 평탄하고 긴 코스. 벤트잔디 대형 그린(약 850㎡). 관리 상태 평이 좋음. 욕장, 250야드 연습장',['홀마다 끊어 갈지 바로 노릴지 선택'],'0948-72-3223',''],
nijo:['파 72, 6,615야드, 1974년 개장','전반은 비교적 평탄, 후반은 까다로움. 바닷바람 계산이 중요하고 그린이 어려움. 욕장 있음. 렌탈클럽 2,750엔',['1번: 바다를 향한 내리막 출발','10번: 바다를 내려다보는 대표 홀'],'092-326-5561','','한국어 예약 2월 평일 1인 11,600엔(식사 포함). 취소료 평일 4,000엔, 주말 8,000엔'],
moonlake:['27홀, 10,348야드, 1992년 개장','서·중·동 코스. 페어웨이가 넓어 티샷이 편하고 두 번째 샷이 중요. 욕장, 300야드 연습장',['중 8번: 연못 넘기기','중 9번: 연못을 넘기는 티샷, 오른쪽 도그레그'],'0949-42-8200',''],
ryuo:['파 71, 5,555야드, 1978년 개장','오르내림이 큰 산악 코스. 쉬지 않고 18홀. 식당 대신 푸드트럭, 욕장 없이 샤워만',['5번 파4 256야드: 계속 오르막, 왼쪽 절벽 주의'],'0948-25-2000',''],
kaho:['파 72, 6,610야드, 1975년 개장','대체로 평탄해 초보도 편함. 전반은 넓고 후반은 숲속 코스. 욕장 없음',['4번: 양쪽 OB, 그린 앞 장애물','15번: 그린 앞 큰 연못, 150야드 치면 넘김'],'0948-82-1101','']};
const GP={candeo:[33.5863,130.4032],dormy:[33.5937,130.4129],oriental:[33.5907,130.4221],croom:[33.5893,130.4160],miyako:[33.5898,130.4228],hisayama:[33.6500,130.5016],dazaifu:[33.5200,130.5450],chikushino:[33.5039,130.5814],saitozaki:[33.6560,130.3530],central:[33.5048,130.6098],daihakata:[33.4529,130.4564],kokusai:[33.7641,130.5856],uchino:[33.5372,130.6596],nijo:[33.4933,130.0634],moonlake:[33.7725,130.6537],ryuo:[33.6164,130.5978],kaho:[33.6072,130.7552]};
const KM=(a,b)=>{const r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.sqrt(x*x+y*y)*6371};
const SH=[['canal','캐널시티 하카타','キャナルシティ博多',33.5898,130.4111,'10~21시, 분수쇼'],['hakata','JR 하카타시티 아뮤플라자','アミュプラザ博多',33.5900,130.4205,'하카타역 연결'],['chika','텐진 지하상가','天神地下街',33.5903,130.3995,'10~20시'],['donki','돈키호테 텐진 본점','ドン・キホーテ福岡天神本店',33.5868,130.3975,'24시간'],['','라라포트 후쿠오카','ららぽーと福岡',33.5653,130.4386,'10~21시, 대형 건담'],['tosu','토스 프리미엄 아울렛','鳥栖プレミアム・アウトレット',33.3990,130.5340,'명품·골프웨어 할인']].map(([im,n,j,a,b,f])=>({im,n,j,p:[a,b],f}));
const SE=[['kushida','구시다신사','櫛田神社 博多',33.5930,130.4106,'하카타 대표 신사'],['yatai','나카스 포장마차 거리','中洲屋台街',33.5911,130.4072,'저녁부터 영업'],['ohori','오호리공원','大濠公園',33.5861,130.3764,'호수 산책'],['tower','후쿠오카타워','福岡タワー',33.5933,130.3515,'전망대, 모모치 해변'],['tenmangu','다자이후 텐만구','太宰府天満宮',33.5215,130.5349,'학문의 신사'],['nanzoin','난조인','南蔵院 篠栗',33.6197,130.5733,'거대한 와불'],['umi','우미노나카미치 해변공원','海の中道海浜公園',33.6630,130.3620,'바닷가 공원'],['miyaji','미야지다케신사','宮地嶽神社',33.7800,130.4860,'바다로 뻗은 빛의 길'],['futami','이토시마 부부바위','桜井二見ヶ浦',33.6400,130.1970,'바다 석양']].map(([im,n,j,a,b,f])=>({im,n,j,p:[a,b],f}));
C.forEach(c=>{const [y,d,k,tel,st,x]=X[c.id];Object.assign(c,{y,d,k,tel,st,x:x||c.x})});
const TR='https://kr.trip.com/hotels/';
const H=[
{id:'candeo',n:'칸데오 호텔 후쿠오카 텐진',j:'カンデオホテルズ福岡天神',a:'텐진',ad:'5-14-5 Watanabedori, Chuo-ku, Fukuoka',zip:'810-0004',ph:'092-738-5600',im:'tenjin',cap:'텐진 거리',w:112000,f:'최상층 노천탕, 8.3점',u:TR+'fukuoka-hotel-detail-2649556/candeo-hotels-fukuoka-tenjin/'},
{id:'dormy',n:'도미인 하카타 기온',j:'ドーミーイン博多祇園',a:'하카타역',ad:'1-12 Reisenmachi, Hakata-ku, Fukuoka',zip:'812-0039',ph:'092-271-5489',im:'dormy',cap:'조식',w:159000,f:'온천, 9.2점',u:TR+'fukuoka-hotel-detail-705534/dormy-inn-hakata-gion/'},
{id:'oriental',n:'오리엔탈 호텔 하카타 스테이션',j:'オリエンタルホテル福岡 博多ステーション',a:'하카타역',ad:'4-23 Hakataekichuogai, Hakata-ku, Fukuoka',zip:'812-0012',ph:'092-461-0170',im:'hakata',cap:'하카타역',w:205000,f:'하카타역 근처, 4성급',u:TR+'fukuoka-hotel-detail-25098057/oriental-hotel-fukuoka-hakata-station/'},
{id:'croom',n:'니시테츠 크룸 하카타',j:'西鉄ホテルクルーム博多',a:'하카타역',ad:'1-17-6 Hakataekimae, Hakata-ku, Fukuoka',zip:'812-0011',ph:'092-413-5454',im:'croom',w:244000,f:'하카타역 도보 4분, 온천 대욕장, 8.9점',u:TR+'fukuoka-hotel-detail-705327/nishitetsu-hotel-croom-hakata/'},
{id:'miyako',n:'미야코 호텔 하카타',j:'都ホテル博多',a:'하카타역',ad:'2-1-1 Hakataekihigashi, Hakata-ku, Fukuoka',zip:'812-0013',ph:'092-441-3111',im:'miyako',w:328000,f:'하카타역 앞, 5성급, 9.5점',u:TR+'fukuoka-hotel-detail-705197/miyako-hotel-hakata/'}];
const H0={id:'',n:'숙소',j:'博多駅',a:'하카타역',im:'hakata',w:0,ad:'',zip:'',ph:'',u:''};GP['']=[33.5897,130.4207];
const F=[
{id:'tenjin',im:'horumon',n:'텐진호르몬 하카타역점',j:'鉄板焼 天神ホルモン 博多駅店',y:1800,f:'대창 철판구이',a:'하카타역 지하'},
{id:'motsuhiro',im:'motsu1',n:'모츠히로 시로가네점',j:'博多もつ処 もつ擴 白金店',y:1850,f:'만두피 덮은 모츠나베',a:'히라오역 도보 8분'},
{id:'ooyama',im:'motsu3',n:'모츠나베 오오야마',j:'博多もつ鍋 おおやま 博多1番街',y:2398,f:'된장 모츠나베',a:'하카타역'},
{id:'yamanaka',im:'motsu2',n:'모츠나베 야마나카',j:'博多もつ鍋 やま中 博多店',y:2920,f:'모츠나베, 자릿세 포함',a:'하카타'},
{id:'hana',im:'kushida',cap:'가게 근처 구시다신사',n:'하나미도리 가와바타도리점',j:'博多華味鳥 川端通り店',y:4500,f:'미즈타키 코스, 개인실',a:'구시다진자마에역 도보 1분',u:'https://ko.hanamidori.net/course/'},
{id:'bakuro',im:'yaki',n:'야키니쿠 바쿠로 하카타점',j:'やきにくのバクロ 博多店',y:6000,f:'와규 야키니쿠',a:'하카타',u:'https://autoreserve.com/ko/restaurants/1Uc76ZjbR2EanTLq997v'}];
const CAR={van:{n:'전용 밴(기사 포함)',one:61500,two:56000,u:'https://www.okinawaobaksa.com/info/kyushu-private-charter-fukuoka/'},car:{n:'전용 승용차(기사 포함)',one:55000,two:50000,u:'https://www.okinawaobaksa.com/info/kyushu-private-charter-fukuoka/'},train:{n:'전철 + 택시'},rent:{n:'렌터카 직접 운전',u:'https://www.okinawaobaksa.com/info/kyushu-private-charter-fukuoka/'}};
const RL=['코스 관리','접객','식사','가성비','페어웨이 넓이','전략성','시설'];
const GD={
hisayama:{r:[4.1,4.2,4.3,4.1,3.2,3.6,3.7],n:56,g:'식사와 코스 관리가 좋다는 평',b:'고려잔디 그린이라 읽기 어렵고, 전반에 안 보이는 홀이 있음',f:[['설계','프로골퍼 3명이 감수'],['카트','승용, GPS 안내'],['캐디','셀프와 캐디 중 선택'],['욕장','있음'],['연습장','13타석 180야드, 26구 330엔, 벙커 연습장'],['대여','신발 880엔'],['복장','청바지와 깃 없는 티셔츠 불가, 모자 착용, 쇠징 신발 불가'],['휴장','1월 1일, 2027년 2월 2~3일'],['가는 길','JR 사사구리역에서 택시 10~12분, 클럽버스 없음']]},
dazaifu:{r:[4.8,4.7,3.7,4.0,4.2,4.0,4.3],n:33,g:'코스 관리와 직원 응대가 이 목록에서 가장 높은 평점',b:'그린이 빠르고 어려움',f:[['코스','오르막, 내리막, 연못 넘기 홀이 고루 있는 구릉 코스'],['카트','승용'],['욕장','있음, 남성 사우나'],['연습장','25타석 220야드, 35구 300엔, 어프로치·벙커'],['대여','신발 540엔부터'],['복장','클럽하우스 재킷 요청, 청바지·티셔츠 불가, 모자 필수'],['가는 길','니시테츠 다자이후역에서 택시 약 3분']]},
chikushino:{r:[4.0,3.8,3.6,3.7,3.7,3.7,3.8],n:98,g:'넓은 페어웨이와 식사가 좋다는 평',b:'예약 사이트에 욕장이 없는 것으로 표시됨',f:[['코스','전반은 연못, 후반은 완만한 내리막이 많음'],['카트','5인승 승용'],['캐디','셀프와 캐디 중 선택'],['욕장','없음'],['연습장','11타석 200야드, 어프로치'],['대여','신발 540엔부터'],['신발','소프트 스파이크만'],['가는 길','니시테츠 아사쿠라가이도역이나 JR 후츠카이치역에서 택시']]},
saitozaki:{n:658,t:4.0,g:'바다 풍경, 관리 잘된 그린, 카트가 페어웨이로 들어가 편하다는 평',b:'티프턴 러프가 어렵고 바닷바람에 주의',f:[['설계','하무로 사다오'],['잔디','그린 벤트, 페어웨이 티프턴'],['카트','GPS 안내, 평소 페어웨이 진입 가능'],['연습장','8타석 40야드, 어프로치·벙커'],['대여','클럽과 신발 있음, 요금은 문의'],['신발','소프트 스파이크만'],['휴장','매월 둘째 월요일'],['클럽버스','JR 사이토자키역, 사이토자키항 (월요일 셀프 영업일은 없음)'],['결제','현금, 카드']]},
central:{r:[3.5,3.7,3.6,3.5,3.5,3.5,3.5],n:282,g:'연못을 넘기는 16번 홀 경치',b:'오후 출발이 약 30분 늦어졌다는 후기',f:[['카트','페어웨이 진입 1인 평일 840엔, 주말 1,210엔 (선택)'],['캐디','셀프'],['욕장','이용 가능, 온천은 아님'],['식당','식사 10~15시, 아침 식사 없음'],['연습장','5타석 30야드, 30구 300엔'],['대여','클럽 3,300엔, 신발 1,650엔'],['복장','골프웨어가 아닌 티셔츠·청바지 불가, 쇠징 신발 불가'],['가는 길','니시테츠 아사쿠라가이도역에서 택시 약 20분']]},
daihakata:{r:[3.8,3.8,3.9,3.7,3.8,3.6,3.9],n:154,g:'식사와 시설, 카트의 페어웨이 진입이 편하다는 평',b:'히노키 코스 후반이 좁다는 후기',f:[['설계','마츠야마 케이지'],['카트','승용, GPS 안내'],['욕장','있음'],['연습장','5타석 20야드, 어프로치·벙커'],['대여','클럽 4,400엔, 신발 1,100엔'],['신발','쇠징 불가'],['취소료','7일 전부터 주말 8,000엔'],['가는 길','JR 하카타미나미역에서 택시 약 25분']]},
kokusai:{r:[4.0,4.0,3.7,3.5,3.7,3.5,3.7],n:243,g:'여자 프로대회(야쿠르트 레이디스)가 20년간 열린 코스',b:'팀이 많아 붐빈다는 후기',f:[['카트','승용, GPS 안내'],['캐디','셀프와 캐디 중 선택'],['욕장','안내가 서로 달라 예약 때 확인'],['대여','클럽 4,400엔부터, 신발 1,100엔부터 (수량 한정)'],['복장','깃 있는 셔츠, 모자 착용, 청바지·샌들 불가'],['휴장','부정기'],['가는 길','JR 아카마역에서 택시 약 10분, 클럽버스 없음']]},
uchino:{r:[3.9,4.1,3.7,3.8,3.5,3.8,3.7],n:71,g:'접객이 좋고 그린이 크다는 평',b:'그린 기복이 커서 퍼트가 어려움',f:[['설계','고자사 쇼조'],['카트','리모컨 카트, 대형 GPS'],['캐디','셀프, 캐디는 예약 후 문의'],['욕장','대욕장과 사우나 (온천 아님, 셀프데이 사우나 휴무)'],['연습장','15타석 250야드, 어프로치·벙커'],['대여','있음, 미리 예약'],['월요일','셀프데이, 점심만 한정 메뉴'],['복장','깃 있는 옷과 모자, 청바지·티셔츠 불가'],['가는 길','JR 가츠라가와역에서 택시 약 15분']]},
nijo:{r:[3.2,3.4,3.6,3.4,2.8,3.3,3.6],n:268,g:'전 홀에서 바다가 보임. 10번 홀 전망이 유명',b:'페어웨이가 좁고, 전후반 사이 1시간 넘게 기다렸다는 후기',f:[['설계','아카호시 야지'],['난이도','코스 레이팅 71.3, 약간 어려운 편'],['카트','5인승, 페어웨이 진입은 일부 플랜만'],['욕장','있음 (7~9월은 샤워만)'],['식당','식사 10~15시, 아침 식사 없음'],['연습장','12타석 150야드, 15구 200엔'],['대여','클럽 2,750엔, 신발 1,100엔'],['복장','티셔츠·청바지 자제, 쇠징 신발 불가'],['가는 길','JR 후쿠요시역에는 택시와 송영이 없어 차로 이동']]},
moonlake:{r:[3.0,3.7,3.6,3.2,3.5,3.5,3.5],n:254,g:'티샷이 떨어지는 곳이 넓고 3퍼트 위험이 적음',b:'카트 도로 상태와 식당 메뉴가 줄었다는 후기',f:[['카트','승용 (비 온 뒤 페어웨이 진입 불가할 수 있음)'],['욕장','있음'],['연습장','14타석 300야드'],['대여','클럽 3,300엔부터, 신발 1,100엔부터'],['복장','골프웨어만, 티셔츠·청바지·트레이닝복 불가'],['가는 길','JR 아카마역에서 택시 약 25분, 클럽버스 없음']]},
ryuo:{r:[3.1,3.7,2.3,3.9,2.3,3.3,2.6],n:327,g:'가성비 평점이 높음',b:'페어웨이가 좁고, 오후 진행이 1시간 늦어졌다는 후기',f:[['날씨','시내보다 약 4도 낮음, 겉옷 준비'],['카트','승용, GPS 안내'],['욕장','없음, 샤워만'],['식당','없음, 푸드트럭'],['연습장','없음'],['대여','클럽 4,400엔, 신발 1,100엔'],['복장','티셔츠·청바지·샌들 불가'],['가는 길','JR 사사구리역에서 택시 약 15분, 약 2,500엔']]},
kaho:{r:[3.1,3.8,3.3,3.6,3.5,3.3,3.5],n:366,g:'평탄한 홀이 많아 초보도 치기 편함',b:'벙커가 단단하고 카트 도로가 나쁘다는 후기',f:[['카트','페어웨이 진입 1인 평일 550엔, 주말 1,100엔 (선택)'],['캐디','없음, 셀프'],['욕장','없음'],['연습장','5타석 80야드, 20구 220엔'],['대여','클럽 3,300엔부터, 신발 있음'],['복장','골프웨어, 쇠징 신발 불가'],['가는 길','JR 이즈카역에서 택시 약 15분, 클럽버스 없음']]}};
const MZ='소곱창에 양배추와 부추를 넣고 끓이는 후쿠오카 대표 전골. 건더기를 먹은 뒤 짬뽕면을 넣어 마무리';
const FD={
ooyama:{d:MZ+'. 이 집은 된장 10종을 섞은 진한 국물이 자랑이고, 곱창은 와규 소장만 씀',m:['된장 모츠나베 (인기 1위)','간장 모츠나베','구마모토 말회','부드러운 곱창 초무침','짬뽕면 사리'],f:[['영업','11:00~23:00'],['자리','하카타역 지하 1층 연결, 카운터석 있음'],['전화','050-5493-8024']]},
motsuhiro:{d:MZ+'. 이 집은 냄비 위를 만두피로 덮어 내는 것이 특징',m:['만두피 덮은 모츠나베','욘고 코스 4,500엔','로쿠마루 코스 6,000엔'],f:[['영업','17:00~24:00'],['휴무','수요일'],['예산','저녁 1인 5,000엔대'],['결제','카드, 페이페이'],['전화','092-401-2718']]},
yamanaka:{d:MZ+'. 1984년 창업, 된장 맛 모츠나베를 처음 퍼뜨린 집. 일본산 소 소장만 씀',m:['된장 맛','간장 맛','샤부샤부식','야마나카 코스 4,980엔','생맥주 690엔'],f:[['자리','건물 2층, 개인실, 금연'],['영업','11:30~14:00, 16:00~23:00'],['결제','카드, 페이페이'],['전화','092-260-8517']]},
tenjin:{d:'소 대창을 눈앞 철판에서 구워 주는 정식집. 대창은 달콤 짭짤한 양념, 안창살은 소금 맛이 인기',m:['호르몬(대창) 정식','믹스 정식','안창살(하라미)'],f:[['영업','10:00~23:00'],['밥','무료 리필'],['자리','모두 카운터석, 4명이 나란히 앉음'],['대기','줄이 있는 편, 후기 기준 약 10분'],['전화','092-413-5129']]},
hana:{d:'닭을 푹 고아 뽀얗게 우린 국물에 끓이는 하카타식 닭 전골(미즈타키). 국물부터 맛보고 닭고기, 채소, 죽 순서로 먹음. 규슈산 닭 하나미도리를 씀',m:['미즈타키 코스','명란','말회','닭껍질 꼬치'],f:[['평일','17:00~23:00'],['토요일','11:30~14:30, 17:00~23:00'],['일·공휴일','11:30~14:30, 17:00~22:00'],['자리','105석, 개인실 (직접 문의)'],['결제','카드, QR결제'],['취소료','당일 100%'],['전화','092-292-0007']]},
bakuro:{d:'가고시마 오자키목장이 직접 운영하는 와규 구이집. 흑모와규 A4~A5만 쓰는 인기점이라 예약 추천',m:['와규 모둠','갈비','곱창류','한국식 메뉴'],f:[['영업','11:30~14:30, 17:00~22:00'],['위치','캐널시티 옆 건물 2층, 하카타역 도보 8분'],['예산','저녁 1인 5,000엔부터, 많이 먹으면 1만엔 가까이'],['자릿세','없음'],['결제','카드, 페이페이'],['전화','092-710-7029']]},
kakuya:{d:'텐진 한가운데서 낮 11시부터 여는 대중 술집. 70가지 넘는 안주를 식권으로 주문',m:['족발튀김','고래 힘줄 폰즈','회','꼬치튀김'],f:[['주문','자판기에서 식권을 사서 창구에 내기'],['영업','11:00~23:00, 연말연시 확인'],['자리','1층 서서, 지하 1층 테이블'],['결제','현금만'],['전화','092-732-7900']]},
yokatai:{d:'규슈 음식을 가볍게 먹는 이자카야. 서서 마시는 자리와 테이블 자리가 나뉨',m:['교자','닭날개튀김','곱창조림','모츠나베'],f:[['영업','13:00~23:30, 테이블은 17:00부터'],['이용','2시간'],['휴무','12월 31일~1월 3일'],['전화','092-441-0085']]},
makanai:{d:'하카타 해산물을 내는 이자카야',m:['오징어 활회 100g 1,850엔','회 모둠 3,650엔','마카나이야 덮밥 1,980엔'],f:[['영업','17:00~22:00'],['휴무','수·일요일'],['결제','카드, 페이페이']]},
tora:{d:'채소를 얇은 삼겹살로 말아 구운 꼬치가 대표. 하카타에서 유행한 스타일',m:['채소말이꼬치','닭날개','야키토리','모츠나베'],f:[['영업','월~토 17:30~23:00'],['휴무','일요일'],['자리','1층 카운터, 2층 테이블'],['음료 무제한','90분 2,200엔, 월~목 3명 이상 (안주·자릿세 별도)']]},
maruya:{d:'사가 요부코에서 바로 오는 오징어 활회가 대표인 해산물 이자카야',m:['오징어 활회','생선회 모둠'],f:[['영업','월~목 15:00~02:00, 금·토 15:00~03:00'],['휴무','일요일'],['자리','개인실, 단체 가능'],['전화','050-5870-5824']]},
kitaro:{d:'텐진 강변 가까운 초밥 이자카야. 붐비는 편이라 예약 추천',m:['초밥','생선회','사케'],f:[['월~토','17:00~23:30'],['일요일','17:00~22:30'],['결제','카드 가능'],['전화','092-406-8682']]}};
const RT=(c,i)=>{if(!S.date)return false;const d=dt(i);return c&&c.id==='saitozaki'&&d.getDay()===1&&d.getDate()>7&&d.getDate()<15||c&&c.id==='hisayama'&&(d.getMonth()===0&&d.getDate()===1||['2027-02-02','2027-02-03'].includes(iso(d)))};

const TM=t=>{const [h,m]=t.split(':');return h*60+ +m},P2=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const OUT=[['7C1451','제주항공','07:00','07:55'],['BX501','에어부산','07:30','08:30'],['TW231','트리니티','09:00','10:00'],['LJ503','진에어','09:00','09:55'],['ZE941','이스타','09:40','10:55'],['BX505','에어부산','10:00','10:55'],['7C1453','제주항공','13:10','14:10'],['LJ513','진에어','15:00','15:55'],['TW235','트리니티','18:00','19:00']];
const BACK=[['7C1452','제주항공','08:55','10:00'],['BX502','에어부산','09:25','10:25'],['TW232','트리니티','11:00','11:55'],['BX506','에어부산','11:55','13:00'],['ZE942','이스타','12:00','13:10'],['7C1454','제주항공','15:10','16:00'],['TW236','트리니티','20:00','21:00']];
const FO=(L,v)=>'<option value="">미정</option>'+L.map(f=>`<option value="${f[0]}"${f[0]===v?' selected':''}>${f[2]}→${f[3]} ${f[1]}</option>`).join('');
const NAV=(d,m)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(d)+'&travelmode='+m+'&dir_action=navigate';
const RAIL={hisayama:{f:340,m:20,s:['하카타역 8번 승강장에서 JR 후쿠호쿠유타카선 승차','사사구리(篠栗)역 하차, 갈아타기 없음'],a:'하카타역',x:3000,t:15},saitozaki:{f:560,m:45,s:['하카타역에서 JR 가고시마본선 승차','가시이(香椎)역에서 가시이선으로 갈아타기','종점 사이토자키(西戸崎)역 하차'],a:'하카타역',x:1500,t:5},dazaifu:{f:480,m:30,s:['니시테츠 후쿠오카(텐진)역에서 급행 승차','니시테츠 후쓰카이치(二日市)역에서 다자이후선으로 갈아타기','다자이후(太宰府)역 하차'],a:'텐진',x:2000,t:10},central:{f:480,m:22,s:['니시테츠 후쿠오카(텐진)역에서 급행 승차','지쿠시(筑紫)역 하차, 갈아타기 없음'],a:'텐진',x:4000,t:20}};
const B=[
{id:'kakuya',im:'izakaya',cap:'참고 사진',n:'타치노미 카도야',j:'角屋 天神 立ち飲み',y:1000,f:'서서 마시는 대중 술집',a:'텐진'},
{id:'yokatai',im:'hakata',cap:'하카타역',n:'요카타이 총본점',j:'よかたい総本店 博多',y:2000,f:'향토 요리와 술, 낮부터 영업',a:'하카타역 치쿠시구치 도보 1분'},
{id:'makanai',im:'river',cap:'나카스 야경',n:'하카타 마카나이야',j:'博多まかない屋',y:3500,f:'해산물 이자카야',a:'하카타·텐진'},
{id:'tora',im:'yakitori',cap:'참고 사진',n:'채소말이꼬치 토라노야',j:'博多やさい巻き串 虎乃家 西中洲',y:4500,f:'채소말이와 야키토리',a:'텐진미나미역 도보 4분'},
{id:'maruya',im:'sashimi',cap:'참고 사진',n:'마루야 니시나카스',j:'まる家 西中洲',y:4500,f:'해산물, 새벽 2시까지, 일요일 휴무',a:'니시나카스'},
{id:'kitaro',im:'sushi',cap:'참고 사진',n:'하카타 키타로스시',j:'博多 喜多郎寿し 天神',y:5000,f:'초밥과 회에 사케',a:'텐진미나미역 도보 2분'}];
const HOL='2026-12-31 2027-01-01 2027-01-02 2027-01-03 2027-01-11 2027-02-11 2027-02-23 2027-03-21 2027-03-22 2027-04-29 2027-05-03 2027-05-04 2027-05-05 2027-07-19 2027-08-11 2027-09-20 2027-09-23 2027-10-11 2027-11-03 2027-11-23 2027-12-31 2028-01-01 2028-01-02 2028-01-03 2028-01-10 2028-02-11 2028-02-23 2028-03-20 2028-04-29 2028-05-03 2028-05-04 2028-05-05 2028-07-17 2028-08-11 2028-09-18 2028-09-22 2028-10-09 2028-11-03 2028-11-23'.split(' ');
const PRE={low:{hotel:'candeo',car:'rent',air:'bus',g:['','ryuo','central',''],g3:['','ryuo','nijo','central'],f:['tenjin','ooyama','motsuhiro']},mid:{hotel:'dormy',car:'van',air:'taxi',g:['','nijo','hisayama',''],g3:['','nijo','kokusai','hisayama'],f:['ooyama','bakuro','hana']},top:{hotel:'miyako',car:'van',air:'taxi',g:['','uchino','chikushino',''],g3:['','uchino','nijo','chikushino'],f:['hana','bakuro','ooyama']}};
const by=(L,id)=>L.find(x=>x.id===id),KEY='fukuoka-golf-4c';
const S0=()=>({e:1,date:'',nights:2,hotel:'',car:'',air:'',flight:224900,out:'',back:'',t:['12:30','08:30','08:30','08:30'],qr:[0,0,0,0],hc:'',nc:'hotel',lunch:0,drink:0,clubs:0,fx:0,g:['','','',''],f:['','',''],b:['','',''],sort:'price',ok:{},real:{}});let S=S0();
// e 표시가 없는 예전 저장값(시험용 일정)은 쓰지 않는다
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.e===1&&Array.isArray(o.g)&&Array.isArray(o.f))S={...S,...o}}catch(e){}
let FX={r:817.7,d:'2026-12-31'};try{const o=JSON.parse(localStorage.getItem('fukuoka-fx'));if(o&&o.d>FX.d&&o.r>300&&o.r<3000)FX=o}catch(e){}
S.rate=S.fx||FX.r;
// 편명 없이 저장된 예전 선택을 편명으로 옮긴다
S.back={'이스타':'ZE942','트리니티':'TW232','제주항공':'7C1452'}[S.back]||S.back;
const num=v=>Math.max(0,+v||0),won=v=>(Math.round(v/1000)*1000).toLocaleString('ko-KR')+'원',yen=v=>v.toLocaleString('ko-KR')+'엔',kr=y=>y*num(S.rate)/100,kw=y=>{const v=kr(y);return (v<1000?Math.round(v):Math.round(v/100)*100).toLocaleString('ko-KR')+'원'},r1=v=>(+v).toLocaleString('ko-KR',{maximumFractionDigits:2});
// 글 속의 엔 금액 옆에 원화를 붙인다
const addKw=e=>{const W=document.createTreeWalker(e,4),T=[];while(W.nextNode())if(/\d엔(?!역)/.test(W.currentNode.data)&&!W.currentNode.parentElement.closest('.nk,option,script,[lang=ja]'))T.push(W.currentNode);T.forEach(t=>{const f=document.createElement('template');f.innerHTML=t.data.replace(/[&<]/g,c=>c==='&'?'&amp;':'&lt;').replace(/([\d,]*\d)엔(?!역)/g,(m,n)=>`<span class="yw">${m}=${kw(+n.replace(/,/g,''))}</span>`);t.replaceWith(f.content)})};
const dt=i=>{const [y,m,d]=(S.date||iso(new Date)).split('-').map(Number);return new Date(y,m-1,d+i)},iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const we=i=>{if(!S.date)return false;const d=dt(i);return d.getDay()%6===0||HOL.includes(iso(d))},lab=i=>{if(!S.date)return i+1+'일차';const d=dt(i);return (d.getMonth()+1)+'.'+d.getDate()+' '+'일월화수목금토'[d.getDay()]};
const fee=(c,i)=>we(i)?c.we:c.wd;
const SUN=i=>{if(!S.date)return 1439;try{const d=dt(i),t=SunCalc.getTimes(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),3)),33.59,130.4).sunset,m=Math.round((t.getTime()+9*36e5)/6e4)%1440;return m>900&&m<1230?m:1080}catch(e){return 1080}};

function calc(){
 const N=S.nights,D=N+1,h=(by(H,S.hotel)||H0),L=[],add=(key,grp,n,sub,v,links,p)=>{const r=S.real[key];L.push({key,grp,n,sub,v:r>0?r:v,est:v,links:links||[],p})};
 if(S.out||S.back)add('flight','항공','부산-후쿠오카 항공권','왕복 4명, '+[S.out,S.back].filter(Boolean).join(' / '),num(S.flight)*4,[['트립닷컴','https://kr.trip.com/flights/airport-pus-fuk/']]);
 if(h.id)add('hotel-'+h.id+'-'+N,'숙소',h.n,'2인실 2개, '+N+'박',h.w*2*N,[['트립닷컴',h.u]]);
 let gd=[];
 for(let i=0;i<D;i++){const c=by(C,S.g[i]);if(!c)continue;gd.push(i);add('golf-'+i+'-'+c.id,'골프',c.n,lab(i)+', 4명',kr((fee(c,i)*4)+num(S.clubs)*3300),glinks(c),{c,i})}
 const tr=gd.filter(i=>S.car==='train'&&RAIL[S.g[i]]),ch=S.car?gd.filter(i=>!tr.includes(i)):[],k=S.car==='train'?CAR.van:CAR[S.car],n=ch.length,ten=h.a==='텐진';
 if(S.car==='rent')add('car-rent-'+D,'이동',k.n,D+'일, 주차·주유 포함',kr(D*11000+N*2000),[['차량 예약',k.u]]);
 else{tr.forEach(i=>{const x=RAIL[S.g[i]];add('rail-'+i+'-'+S.g[i],'이동','전철 + 택시 2대',lab(i)+' 왕복, 택시비는 추정',kr(x.f*8+x.x*4))});
  if(n)add('car-'+(S.car==='train'?'van':S.car)+'-'+n,'이동',k.n,'골프 '+n+'일',kr(n*(n>1?k.two:k.one)),[['차량 예약',k.u]]);
  const t=(ch.includes(0)?0:1)+(ch.includes(N)?0:1),AF={bus:(ten?500:400)*4,subway:260*4,taxi:3000}[S.air];if(t&&S.air)add('air','이동','공항 '+{bus:'버스',subway:'지하철',taxi:'택시 2대'}[S.air],t===2?'왕복':'편도',kr(t*AF))}
 for(let i=0;i<N;i++){const f=by(B,S.b[i]);if(f)add('bar-'+i+'-'+f.id,'식사',f.n,lab(i)+' 2차, 4명',kr(f.y*4),[['지도',Q(f.j)]])}
 for(let i=0;i<N;i++){const f=by(F,S.f[i]);if(f)add('food-'+i+'-'+f.id,'식사',f.n,lab(i)+' 저녁, 4명',kr((f.y+num(S.drink))*4),[[f.u?'식당 예약':'지도',f.u||Q(f.j)]])}
 if(num(S.lunch))add('lunch','식사','아침·점심',D+'일, 4명',kr(num(S.lunch)*4*D));if(h.id)add('tax','숙소','숙박세','1인 1박 200엔',kr(200*4*N));
 return {L,T:L.reduce((a,x)=>a+x.v,0),gd,ch}}
const glinks=c=>[c.ko&&['한국어 예약',K(c.ko)],c.ra&&['라쿠텐',R(c.ra)],c.ja&&['자란',J(c.ja)]].filter(Boolean);
const A=(l,g)=>l.map(([t,u],i)=>`<a class="btn${g&&!i?' go':''}" target="_blank" rel="noopener" href="${u}">${t}</a>`).join('');
const opts=(L,v,none)=>(none?`<option value="">${none}</option>`:'')+L.map(x=>`<option value="${x.id}"${x.id===v?' selected':''}>${x.n}</option>`).join('');
const wn=v=>won(v).replace('원','<span>원</span>');let last,HM='';
const IMG=to=>{const [k,id]=to.split(':');return k==='c'?id:by({h:H,f:F,b:B}[k],id).im};
function draw(){
 S.rate=S.fx||FX.r;
 const r=last=calc(),{L,T}=r,N=S.nights,D=N+1,h=(by(H,S.hotel)||H0);
 for(const i of['one','one2','one3'])$(i).innerHTML=wn(T/4);$('all').innerHTML=$('all3').innerHTML=wn(T);$('app').classList.toggle('zero',!T);$('pa').style.display=S.date&&T?'':'none';$('copy').hidden=!T;for(const k of['date','nights'])if(document.activeElement!==$(k+'2'))$(k+'2').value=S[k];
 for(const i of['out','back','date','nights','car','air','flight','lunch','drink','clubs'])if(document.activeElement!==$(i))$(i).value=S[i];
 $('air').disabled=S.car==='rent';for(const k of['air','car']){const e=$(k+'2');e.innerHTML=$(k).innerHTML;e.value=S[k];e.disabled=$(k).disabled}
 const G=['항공','숙소','골프','이동','식사'].map(g=>[g,L.filter(x=>x.grp===g).reduce((a,x)=>a+x.v,0)/4]),M=Math.max(...G.map(x=>x[1]),1);
 $('bars').innerHTML=!T?'':G.map(([g,v])=>`<div class="c"><span>${g}</span><i style="width:${v/M*100}%"></i><span class="n">${won(v)}</span></div>`).join('');
 const me=G[1][1]+G[2][1]+G[3][1],P=[['직접 예약 '+r.gd.length*18+'홀',me,1],['삼진여행 54홀',970000]],X=Math.max(...P.map(p=>p[1]));
 $('cmp').innerHTML=N===2&&h.id&&r.gd.length&&S.car?'<h3>숙소·골프·차량 1인</h3>'+P.map(([n,v,m])=>`<div class="c k${m?' me':''}"><span>${n}</span><i style="width:${v/X*100}%"></i><span class="n">${won(v)}</span></div>`).join('')+`<div class="row fill" style="margin-top:10px"><a class="btn" target="_blank" rel="noopener" href="https://samjintravel.com/fukuoka-city-value-golf-2026/">삼진여행</a></div>`:'';

 const ten=h.a==='텐진',rent=S.car==='rent',rl=c=>S.car==='train'&&c&&RAIL[c.id],mv=c=>rl(c)?rl(c).m+rl(c).t+25:c.min,ride=c=>rent?'렌터카':rl(c)?'전철 + 택시':S.car==='train'?CAR.van.n:(CAR[S.car]||{n:'택시나 전용차'}).n,HT=!!h.id,o=OUT.find(f=>f[0]===S.out),b=BACK.find(f=>f[0]===S.back),arr=o?TM(o[3]):0,dep=b?TM(b[2]):1439;
 const toH=rent?['렌터카',20]:S.air==='bus'?(ten?['공항버스, 1인 500엔',30]:['공항버스, 1인 400엔',20]):S.air==='subway'?['무료 셔틀 + 지하철, 1인 260엔',ten?35:30]:S.air?['택시 2대, 1대 약 1,500엔',15]:['',20],toS=[toH[0],toH[1]+'분'].filter(Boolean).join(', ');
 const li=(t,n,sub,c,to)=>`<li class="${c||''}"><time>${P2(t)}</time><div>${to?`<button data-d="${to}">${n}</button>`:`<b>${n}</b>`}${sub?`<span class="mut">${sub}</span>`:''}</div>${to?`<button class="th" data-d="${to}" aria-label="${n}"><img loading="lazy" decoding="async" src="img/s/${IMG(to)}.webp" alt=""></button>`:''}</li>`;
 $('days').innerHTML=Array.from({length:D},(_,i)=>{const c=by(C,S.g[i]),f=i<N?by(F,S.f[i]):0,E=[];let at=o?0:480;
  if(!i){if(o){E.push(li(TM(o[2])-120,'김해공항 국제선','체크인, 골프백 위탁'),li(TM(o[2]),o[1]+' '+o[0]+' 출발','부산 → 후쿠오카'),li(arr,'후쿠오카공항 도착','입국심사, 수하물, 세관'));at=arr+60}}
   else if(HT)E.push(li(c?0:510,h.n,i===N?'조식, 체크아웃':'조식'));
  if(c){const min=i||!o?0:Math.ceil((at+mv(c)+45)/30)*30,tee=Math.max(TM(S.t[i]),min),go=tee-mv(c)-50;
   if(i&&HT)E[0]=li(go-60,h.n,i===N?'조식, 체크아웃':'조식');
   if(i||o)E.push(li(i?go:at,(i?'숙소':'공항')+' 출발',ride(c)+' '+mv(c)+'분'));E.push(li(tee-45,c.n+' 도착','접수, 환복, 연습','','c:'+c.id),li(tee,'티오프','18홀, 1인 '+yen(fee(c,i)),'g'));
   if(c.id!=='ryuo')E.push(li(tee+135,'클럽하우스 점심','9홀 후 약 1시간'));
   at=tee+(c.id==='ryuo'?270:330);E.push(li(at,'라운드 종료',at>SUN(i)-15?'일몰 '+P2(SUN(i))+'. 티오프를 앞당기거나 9홀로':/욕장 없|샤워만/.test(c.d)?'정리':'목욕, 정산',at>SUN(i)-15?'bad':''));at+=45;
   if(i<N){at+=mv(c);if(HT)E.push(li(at,h.n,i?'휴식':'체크인','','h:'+h.id))}
   else{at+=mv(c);const bad=at>dep-90;if(b)E.push(li(at,'후쿠오카공항 국제선',bad?'비행기 시간 부족. 오는 편이나 티오프를 바꾸기':'체크인, 골프백 위탁',bad?'bad':''))}
     }else if(!i){if(HT&&o){E.push(li(at,'공항 → 숙소',toS),li(at+toH[1]+10,h.n,at+toH[1]<900?'짐 맡기기':'체크인','','h:'+h.id));if(at+toH[1]<780)E.push(li(Math.max(720,at+toH[1]+40),'점심','숙소 주변'));if(at+toH[1]<900)E.push(li(900,h.n,'체크인'))}else if(HT)E.push(li(900,h.n,'체크인','','h:'+h.id))}
   else if(i<N){if(HT)E.push(li(660,'자유 시간','하카타, 텐진'))}
   else if(b){if(HT&&dep-190>660)E.push(li(660,'체크아웃 후 자유 시간','쇼핑, 점심'));if(HT)E.push(li(dep-150,'숙소 → 공항',toS));E.push(li(dep-120,'후쿠오카공항 국제선','체크인, 골프백 위탁'))}
  if(f)E.push(li(Math.max(1110,Math.ceil((at+30)/30)*30),f.n,f.a+', 1인 '+yen(f.y),'','f:'+f.id));
  const br=i<N&&by(B,S.b[i]);if(br)E.push(li(Math.max(1230,Math.ceil((at+150)/30)*30),br.n,'2차, '+br.a+', 1인 '+yen(br.y),'','b:'+br.id));
  if(i===N&&b)E.push(li(dep,b[1]+(/\d/.test(b[0])?' '+b[0]:'')+' 출발','후쿠오카 → 부산'),li(TM(b[3]),'김해공항 도착'));
  return `<div class="sc day" data-p="plan-${i}">${RT(c,i)?`<p class="dk warn">${c.n} 휴장일. 다른 골프장으로 변경</p>`:''}${we(i)?'<p class="dk warn">주말·공휴일 요금</p>':''}<ol>${E.join('')}</ol><div class="set">${!i?`<label class="w2">가는 편<select id="o3" data-m="out">${FO(OUT,S.out)}</select></label>`:''}${i===N?`<label class="w2">오는 편<select id="b3" data-m="back">${FO(BACK,S.back)}</select></label>`:''}${!i?`<label class="w2">숙소<select id="h3" data-m="hotel">${opts(H,S.hotel,'미정')}</select></label>`:''}<label>골프장<select id="g${i}" data-g="${i}">${opts(C,S.g[i],'미정')}</select></label>${c?`<label>티오프<select id="t${i}" data-t="${i}">${Array.from({length:14},(_,k)=>P2(420+k*30)).map(v=>`<option${v===S.t[i]?' selected':''}>${v}</option>`).join('')}</select></label>`:''}${i<N?`<label>저녁<select id="f${i}" data-f="${i}">${opts(F,S.f[i],'미정')}</select></label><label>2차 술집<select id="b${i}" data-b="${i}">${opts(B,S.b[i],'미정')}</select></label>`:''}</div></div>`}).join('');
 tabs('plan',Array.from({length:D},(_,i)=>[String(i),(i+1)+'일차'+(S.date?' '+lab(i):'')]));
 // 가는 길
 const nb=(jp,w)=>`<div class="nb"><a class="btn go" target="_blank" rel="noopener" href="${NAV(jp,'driving')}">차 내비 시작</a><a class="btn" target="_blank" rel="noopener" href="${NAV(jp,'transit')}">대중교통</a>${w?`<a class="btn" target="_blank" rel="noopener" href="${NAV(jp,'walking')}">걷기</a>`:''}<button data-tx="${jp}">기사님께 보여주기</button></div>`;
 const WL=[],W=(t,l,jp,w,lb,o)=>(WL.push([o,lb,`<div class="wy" data-p="way-${o}"><div class="wp"><img src="img/${o===99?'airport':o===0?(S.air==='subway'&&!c0&&!rent?'subway':h.im):o%10===1?by(C,S.g[(o-1)/10]).id:o%10===2?by(F,S.f[(o-2)/10]).im:by(B,S.b[(o-3)/10]).im}.jpg" alt=""><h2>${t}</h2></div><ol>${l.map(x=>`<li>${x}</li>`).join('')}</ol>${nb(jp,w)}</div>`]),'');
 const c0=last.ch.includes(0)&&by(C,S.g[0]),cN=last.ch.includes(N)&&by(C,S.g[N]);
 const a1=rent?['입국장에서 렌터카 회사 안내 따라 이동','국제운전면허증과 여권 제시 후 차량 인수','아래 내비를 켜고 숙소로 출발']:c0?['입국장에서 전용차 기사 만나기','골프백과 가방 싣기',c0.n+'에서 라운드 후 숙소로 이동']:S.air==='bus'?(ten?['국제선 1층 8번 승강장으로 이동','텐진행 버스 승차. 1인 500엔, 4명 2,000엔, 약 30분','텐진에서 내려 숙소까지 걷기']:['입국장을 나와 오른쪽으로 직진, 로손을 지나 6·7번 승강장','하카타역행 버스 승차. 1인 400엔(카드 380엔), 4명 1,600엔, 15~25분','종점 하카타역 치쿠시구치에서 내려 숙소까지 걷거나 택시','공항 출발 08:00~21:00']):S.air==='subway'?['국제선 1층 무료 셔틀 승강장에서 국내선행 승차, 약 10분','국내선 지하 후쿠오카공항역에서 공항선 승차. 1인 260엔, 4명 1,040엔',ten?'5번째 역 텐진에서 내리기, 약 11분':'2번째 역 하카타에서 내리기, 약 5분','숙소까지 걷거나 택시','골프백이 크면 버스나 택시가 편함']:['입국장을 나와 택시 승강장으로 이동','골프백 때문에 2대로 나눠 타기 (1대 약 1,500엔)','기사님께 숙소 이름 보여주기'];
 const back=rent?['공항 렌터카 영업소에 주유 후 반납','회사 차량으로 국제선 터미널 이동']:cN?['전용차에 짐을 모두 싣고 체크아웃',cN.n+' 라운드 후 바로 공항으로 이동','국제선 터미널에서 내리기']:S.air==='bus'?[ten?'텐진에서 후쿠오카공항 국제선행 버스 승차. 1인 500엔':'하카타역 치쿠시구치에서 국제선행 버스 승차. 1인 400엔','국제선 터미널에서 내리기',ten?'시간이 안 맞으면 지하철이나 택시 이용':'막차 18:24 무렵. 이후에는 지하철이나 택시 이용']:S.air==='subway'?[(ten?'텐진':'하카타')+'역에서 공항선 후쿠오카공항행 승차. 1인 260엔','종점 후쿠오카공항역(국내선)에서 내리기','지상 무료 셔틀로 국제선까지 이동, 10~15분']:['숙소 프런트에 택시 2대 요청','기사님께 국제선 터미널이라고 보여주기','출발 2시간 전 도착'];
 void((S.air||rent||c0?W('공항 → '+h.n,a1,h.j,1,'공항→숙소',0):'')+Array.from({length:D},(_,i)=>{const c=by(C,S.g[i]);return c?W((i?'숙소':'공항')+' → '+c.n,rl(c)?[(i+1)+'일차, 갈아타기 포함 약 '+mv(c)+'분',rl(c).a+'까지 이동'+((rl(c).a==='텐진')!==ten?' (지하철 공항선)':''),...rl(c).s,'전철 1인 '+yen(rl(c).f)+', 4명 '+yen(rl(c).f*4),'역에서 '+(c.id==='saitozaki'?'클럽버스(예약) 또는 ':'')+'택시 2대, 약 '+rl(c).t+'분','돌아올 택시는 클럽하우스에 부탁']:[(i+1)+'일차, 차로 약 '+c.min+'분',rent?'렌터카에 골프백 싣고 출발':(i?'숙소 앞에서 ':'입국장에서 ')+ride(c)+' 승차, 돌아올 때도 같은 차',S.car==='train'?'전철역이 멀어 전용차로 이동':RAIL[c.id]?'전철로도 가능: 1인 '+yen(RAIL[c.id].f)+' + 역에서 택시':'전철역이 멀어 차로 이동','티오프 45분 전 도착'],c.j,0,c.n,i*10+1):''}).join('')+Array.from({length:N},(_,i)=>{const f=by(F,S.f[i]);return f?W('숙소 → '+f.n,[(i+1)+'일차 저녁',f.a,S.car==='rent'?'술을 마시면 운전 금지, 택시 이용':'돌아올 때는 택시가 편함'],f.j,1,f.n,i*10+2):''}).join('')+Array.from({length:N},(_,i)=>{const f=by(B,S.b[i]);return f?W('2차 → '+f.n,[(i+1)+'일차 밤',f.a],f.j,1,f.n,i*10+3):''}).join('')+(S.air||rent||cN?W('숙소 → 공항',back,APT,0,'숙소→공항',99):''));WL.sort((a,b)=>a[0]-b[0]);$('ways').innerHTML=WL.map(x=>x[2]).join('');tabs('map',[...(HT||r.gd.length?[['m','내 일정']]:[]),['c','골프장'],['h','숙소'],['s','쇼핑'],['t','관광']]);tabs('way',WL.map(x=>[String(x[0]),x[1]]));
 // 예약 방법
 const hc=by(C,S.hc)||C[0];let hi=S.g.indexOf(hc.id);if(hi<0||hi>N)hi=Math.min(1,N);const hd=dt(hi),tt=S.t[hi],hh=+tt.slice(0,2),half=tt.slice(3)==='30';
 const MO='이치 니 산 시 고 로쿠 시치 하치 쿠 쥬 쥬이치 쥬니'.split(' '),DY='츠이타치 후츠카 밋카 욧카 이츠카 무이카 나노카 요오카 코코노카 토오카 쥬이치니치 쥬니니치 쥬산니치 쥬욧카 쥬고니치 쥬로쿠니치 쥬시치니치 쥬하치니치 쥬쿠니치 하츠카 니쥬이치니치 니쥬니니치 니쥬산니치 니쥬욧카 니쥬고니치 니쥬로쿠니치 니쥬시치니치 니쥬하치니치 니쥬쿠니치 산쥬니치 산쥬이치니치'.split(' '),HR={7:'시치지',8:'하치지',9:'쿠지',10:'쥬지',11:'쥬이치지',12:'쥬니지',13:'이치지'};
 const say=[['もしもし、ゴルフの予約をお願いします。','모시모시, 고루후노 요야쿠오 오네가이시마스','여보세요, 골프 예약 부탁합니다'],['韓国語か英語が話せる方はいますか。','캉코쿠고카 에이고가 하나세루 카타와 이마스카','한국어나 영어 하시는 분 있나요?'],S.date?[`${hd.getMonth()+1}月${hd.getDate()}日、4名です。`,`${MO[hd.getMonth()]}가츠 ${DY[hd.getDate()-1]}, 욤메이데스`,`${hd.getMonth()+1}월 ${hd.getDate()}일, 4명입니다`]:['〇〇月〇〇日、4名です。','(날짜), 욤메이데스','○월 ○일, 4명입니다'],[`${hh>12?'午後1':(hh<12?'午前':'')+hh}時${half?'半':''}ごろ、空いていますか。`,`${hh>12?'고고 ':hh<12?'고젠 ':''}${HR[hh]}${half?' 한':''} 고로, 아이테이마스카`,`${tt}쯤 자리 있나요?`],['セルフ、カート付きでお願いします。','세루후, 카-토 츠키데 오네가이시마스','캐디 없이, 카트 포함으로 부탁합니다'],['税込みで、1人いくらですか。','제이코미데, 히토리 이쿠라데스카','세금 포함 1인 얼마인가요?'],['キャンセル料はいつからですか。','캰세루료-와 이츠카라데스카','취소료는 언제부터인가요?'],['名前は〇〇です。','나마에와 (이름) 데스','이름은 ○○입니다'],['ありがとうございます。よろしくお願いします。','아리가토-고자이마스. 요로시쿠 오네가이시마스','감사합니다. 잘 부탁합니다']];
 const hear=[['空いています','아이테이마스','자리 있습니다'],['いっぱいです','입파이데스','예약이 꽉 찼습니다'],['お名前は？','오나마에와','성함은요?'],['お電話番号は？','오뎅와방고-와','전화번호는요?']];
 const sl=(L,p)=>L.map(([a,b,c])=>`<li style="display:flex;gap:10px;align-items:center;justify-content:space-between"><div><b>${b}</b><span lang="ja">${a}</span><span>${c}</span></div>${p?`<button style="flex:none" data-sp="${a.replace('〇〇','')}">말하기</button>`:''}</li>`).join('');
 if(document.activeElement!==$('hc'))$('hc').innerHTML=opts(C,hc.id);
 $('hx').innerHTML=hc.x?`<p class="warn" style="margin-top:12px">${hc.x}</p>`:'';
 $('hows').innerHTML=(hc.ko?`<div class="st" data-p="how-k"><ol><li>아래 버튼으로 ${hc.n} 화면 열기</li><li>플랜, 날짜${S.date?`(${lab(hi)})`:''}, 인원 4명 선택</li><li>예약하기 누르고 이름과 연락처 입력</li><li>확정 연락을 받으면 2일 안에 결제 (안 하면 자동 취소)</li><li>변경과 취소는 카카오톡에서 "오키나와오박사 숙박,골프" 검색해 요청</li></ol><p class="mut">취소료: 10~8일 전 30%, 7~3일 전 50%, 2일 전부터 100% (니조 CC 기준)</p><div class="row fill" style="margin-top:12px"><a class="btn go" target="_blank" rel="noopener" href="${K(hc.ko)}">한국어 예약 열기</a></div></div>`:'')+`<div class="st" data-p="how-j"><ol><li>크롬으로 열고, 화면 번역을 한국어로</li><li>회원가입: 이메일, 비밀번호, 영문 이름, 생년월일</li><li>전화번호는 한국 휴대폰을 +82 10 형식으로. 없는 번호를 넣으면 예약이 취소될 수 있음</li><li>날짜${S.date?' '+lab(hi):''}, 4명으로 검색</li><li>플랜에서 5가지 확인: 1인 총액(総額), 점심 포함(昼食付), 현지 결제(現地決済), 취소료(キャンセル料), 셀프(セルフ)</li><li>시간을 고르고 대표자와 동반자 이름 입력</li><li>날짜와 시간을 다시 보고 예약 확정</li><li>예약 완료(予約完了) 메일 확인 후 캡처</li></ol><p class="mut">결제는 골프장에서. 3일 전부터는 사이트에서 취소가 안 될 수 있어 전화로 취소</p><div class="row fill" style="margin-top:12px">${A(glinks(hc).filter(x=>x[0]!=='한국어 예약'),1)}</div></div><div class="st" data-p="how-t"><a class="tel" href="tel:+81${hc.tel.replace(/\D/g,'').slice(1)}">+81 ${hc.tel.slice(1)}</a><p class="mut">일본에서 걸 때 ${hc.tel}. 낮 시간에 전화. 스피커폰으로 켜고 말하기를 누르면 일본어로 대신 말함. 어려우면 숙소 프런트에 부탁</p>${last.L.some(l=>l.key==='golf-'+hi+'-'+hc.id)?`<button data-jp="golf-${hi}-${hc.id}" style="width:100%;margin-top:8px">일본어 문의문 복사</button>`:''}<ol class="say">${sl(say.filter(x=>!x[0].includes('〇〇')),1)}${sl(say.filter(x=>x[0].includes('〇〇')))}</ol><h3 style="margin-top:16px">들리는 말</h3><ol class="say">${sl(hear)}</ol></div>`;
 tabs('how',[hc.ko&&['k','한국어 사이트'],['j',hc.ra?'라쿠텐':'자란'],['t','전화']].filter(Boolean));
 // 주변
 const an=[{id:'hotel',n:HT?h.n:'하카타역',j:h.j,p:GP[h.id]},...S.g.slice(0,D).map(id=>by(C,id)).filter((c,i,a)=>c&&a.indexOf(c)===i).map(c=>({id:c.id,n:c.n,j:c.j,p:GP[c.id]}))],ac=by(an,S.nc)||an[0];
 if(document.activeElement!==$('nc'))$('nc').innerHTML=opts(an,ac.id);
 $('ns').innerHTML=[['맛집','レストラン'],['이자카야','居酒屋'],['라멘','ラーメン'],['쇼핑몰','ショッピングモール'],['편의점','コンビニ'],['드럭스토어','ドラッグストア'],['온천','温泉'],['관광지','観光スポット'],['카페','カフェ']].map(([k,q])=>`<a class="btn" target="_blank" rel="noopener" href="${Q(q+' '+ac.j+' 周辺')}">${k}</a>`).join('');
 const PL=L=>L.map(x=>({...x,km:KM(ac.p,x.p)})).sort((a,b)=>!a.im-!b.im||a.km-b.km).map(x=>`<a class="pt" target="_blank" rel="noopener" href="${NAV(x.j,x.km<2?'walking':ac.id==='hotel'&&x.km<12?'transit':'driving')}">${x.im?`<img loading="lazy" decoding="async" src="img/s/${x.im}.webp" alt="">`:''}<span class="tr">${x.km<10?x.km.toFixed(1):Math.round(x.km)}km</span><h3>${x.n}</h3><span class="s">${x.f}</span></a>`).join('');
 $('shop').innerHTML=PL(SH);$('see').innerHTML=PL(SE);
 tabs('near',[['q','찾기'],['s','쇼핑'],['t','관광지']]);tabs('cost',[['a','금액'],['b','조건']]);tabs('food',[['f','저녁'],['b','술집']]);tabs('entry',[['p','여권'],['w','사전 등록'],['h','항공·숙소'],['a','도착 후']]);
 // 러닝
 const rt=(a,w)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a)+'&destination='+encodeURIComponent(a)+'&waypoints='+encodeURIComponent(w.join('|'))+'&travelmode=walking',loop=P=>P.reduce((a,p,i)=>i?a+KM(P[i-1],p)*1.25:0,0),hp=GP[h.id],HO=HT?'숙소':'하카타역',k1=loop([hp,[33.5898,130.4111],[33.5925,130.4063],[33.5899,130.4030],hp]),k2=2*KM(hp,[33.5890,130.3795])*1.2+2;
 $('runs').innerHTML=[['ohori','오호리공원 호수 한 바퀴','2km',['평탄한 호숫가, 러닝 구간이 따로 있음','밤 10시까지 조명','지하철 오호리코엔역에서 걸어서 약 7분'],NAV('大濠公園','transit')],['river','강변 아침 코스','약 '+Math.round(k1)+'km',[HO+' → 캐널시티 → 나카스 강변 → 텐진중앙공원 → '+HO,'라운드 전 가볍게 뛰기 좋은 거리','신호등이 있어 천천히'],rt(h.j,['キャナルシティ博多','中洲 福博であい橋','天神中央公園'])],['ohori',HO+'에서 오호리공원 왕복','약 '+Math.round(k2)+'km',[HO+' → 오호리공원 호수 한 바퀴 → '+HO,'골프 없는 날 추천','돌아올 때는 지하철도 가능'],rt(h.j,['大濠公園'])],['momochi','모모치 해변','약 5km',['후쿠오카타워에서 출발해 해변을 따라 왕복','바다 전망, 해 질 무렵 추천','타워까지는 버스나 택시로 이동'],NAV('福岡タワー','transit')]].map(([im,n,k,l,u])=>`<a class="pt" target="_blank" rel="noopener" href="${u}"><img loading="lazy" decoding="async" src="img/${im}.jpg" alt=""><span class="n">${k}</span><h3>${n}</h3><span class="s">${l.join('. ')}</span></a>`).join('');
 // 입국
 const VJ=[['도착일',S.date&&iso(dt(0))],['항공편',S.out],['출발지','Busan (PUS)'],['체류 기간',S.date&&N+'박'],['우편번호',h.zip],['숙소 주소',h.ad],['숙소 전화',h.ph]].filter(x=>x[1]);
 $('vj').innerHTML=VJ.map(([k,v])=>`<div class="vj"><div><span class="mut">${k}</span><b>${v}</b></div><button data-cp="${v}" aria-label="${k} 복사">복사</button></div>`).join('');
 $('qr').innerHTML=S.qr.map((q,i)=>`<button data-qr="${i}" aria-pressed="${!!q}">${i+1}번${q?' 완료':''}</button>`).join('');
 document.querySelectorAll('[data-sort]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sort===S.sort));
 const so={price:(a,b)=>a.wd-b.wd,min:(a,b)=>a.min-b.min||a.wd-b.wd,star:(a,b)=>b.star-a.star}[S.sort];
 const day=(L,id,n)=>L.slice(0,n).map((x,i)=>x===id?i+1+'일차':'').filter(Boolean).join(', '),em=t=>t?`<em>${t}</em>`:'',pic=x=>x.im?`<img loading="lazy" decoding="async" src="img/s/${x.im}.webp" alt="">`:`<span class="ti" lang="ja">${x.t}</span>`;
 const pt=(k,x,im,sel,tr,nm,p1,p2)=>`<button class="pt${sel?' sel':''}" data-d="${k}:${x.id}"><img loading="lazy" decoding="async" src="img/s/${im}.webp" alt="">${sel?`<em>${sel}</em>`:''}${tr?`<span class="tr">${tr}</span>`:''}<h3>${nm}</h3><span class="nk"><span class="n">${p1}</span><b>${p2}</b></span></button>`;
 $('courses').innerHTML=[...C].sort(so).map(c=>pt('c',c,c.id,day(S.g,c.id,D),`${c.min}분 ★${(GD[c.id].t||c.star).toFixed(1)}`,c.n,yen(c.wd),kw(c.wd))).join('');
 $('hotels').innerHTML=H.map(x=>pt('h',x,x.im,x.id===S.hotel?'선택':'',x.f,x.n,won(x.w/2),'1인 1박')).join('');
 const fl=(L,k)=>L.map(x=>pt(k,x,x.im,day(S[k],x.id,N),'',x.n,yen(x.y),kw(x.y))).join('');
 $('foods').innerHTML=fl(F,'f');$('bars-l').innerHTML=fl(B,'b');
 // 환율
 $('fxr').innerHTML=r1(S.rate)+'<span>원</span>';$('fxb').textContent=r1(S.rate)+'원';$('fxd').textContent=S.fx?'직접 입력':FX.d.replace(/-/g,'.')+' 환율';$('lunchw').textContent=S.lunch?kw(num(S.lunch)):'';$('drinkw').textContent=S.drink?kw(num(S.drink)):'';
 $('rate').hidden=!S.fx;if(document.activeElement!==$('rate'))$('rate').value=S.rate;document.querySelectorAll('[data-fx]').forEach(e=>e.setAttribute('aria-pressed',(e.dataset.fx==='m')===!!S.fx));
 $('fxt').innerHTML=[100,200,300,500,800,1000,1500,2000,3000,5000,10000,20000,30000,50000].map(y=>`<p><span class="n">${yen(y)}</span><b class="n">${kw(y)}</b></p>`).join('');conv('cy');
 // 첫 화면
  const cd=(at,im,t,u,p,tag='button')=>`<${tag} class="pt" ${at}><img loading="lazy" decoding="async" src="img/s/${im}.webp" alt=""><b>${t}</b><span>${u}</span>${p?`<span class="n">${p}</span>`:''}</${tag}>`,rx=(t,u,v,L,k)=>`<section class="rx${k||''}"><div class="rh"><h2>${t}</h2><span class="mut">${u}</span><button ${v}>전체</button></div><div class="rl">${L.join('')}</div></section>`,rate=c=>GD[c.id].t||c.star,pk=(L,I)=>I.map(id=>by(L,id));
 const HT0=rx('추천 골프장','평일 1인','data-v="golf"',C.filter(c=>c.id!=='dazaifu').sort((a,b)=>rate(b)-rate(a)||a.min-b.min).slice(0,6).map(c=>cd(`data-d="c:${c.id}"`,c.id,c.n,`★${rate(c).toFixed(1)} ${c.f}`,kw(c.wd))),' g')
 +rx('추천 맛집','1인','data-v="food" data-t="f"',pk(F,['ooyama','bakuro','yamanaka','tenjin']).map(x=>cd(`data-d="f:${x.id}"`,x.im,x.n,x.f,kw(x.y))))
 +rx('추천 술집','1인','data-v="food" data-t="b"',pk(B,['maruya','tora','kitaro','kakuya']).map(x=>cd(`data-d="b:${x.id}"`,x.im,x.n,x.f,kw(x.y))))
 +rx('추천 숙소','1인 1박','data-v="stay"',pk(H,['miyako','dormy','croom','candeo']).map(x=>cd(`data-d="h:${x.id}"`,x.im,x.n,x.f,won(x.w/2))))
 +rx('추천 관광','','data-v="near" data-t="t"',['tower','ohori','tenmangu','futami','kushida','nanzoin'].map(im=>SE.find(x=>x.im===im)).map(x=>cd(`target="_blank" rel="noopener" href="${Q(x.j)}"`,x.im,x.n,x.f,'','a')));
 if(HM!==HT0){HM=HT0;$('g3').innerHTML=HT0}
 // 상세
 const dv=()=>{if(!V.d)return;TB.d=TB.d||'a';const [k,id]=V.d.split(':'),x=by({c:C,h:H,f:F,b:B}[k],id);if(!x)return;const bk='<button class="back" id="bk" aria-label="목록으로"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>',hd=(im,cap)=>`<figure class="dp">${bk}<span class="n dt"><small>1인</small>${won(T/4)}</span>${im?`<img src="img/${im}.jpg" alt="${x.n}">`:`<span class="ti" lang="ja">${x.t}</span>`}${cap?`<figcaption>${cap}</figcaption>`:''}<span class="n dn">${sib().indexOf(V.d)+1} / ${sib().length}</span></figure>`;
  const top=$('v-d').querySelector('.sc')?.scrollTop||0,same=$('v-d').dataset.k===V.d;$('v-d').dataset.k=V.d;
  $('v-d').innerHTML=k==='c'?hd(x.id)+`<div class="tabs" id="tb-d">${[['a','코스'],['b','시설·준비'],['c','평점']].map(([t,n])=>`<button data-tb="d" data-t="${t}" aria-pressed="${TB.d===t}">${n}</button>`).join('')}</div><div class="sc" data-p="d-a"><div class="dh"><div><h2>${x.n}</h2><p class="mut" style="text-align:left">${x.y}</p></div><p class="mut">공항 ${x.min}분<br>${x.h}홀${x.star?' ★'+x.star.toFixed(1):''}</p></div><div class="pp nk"><p><span class="mut">평일 1인</span><b class="n">${yen(x.wd)}</b><b class="w">${kw(x.wd)}</b><span class="mut">4인 ${won(kr(x.wd*4))}</span></p><p><span class="mut">주말 1인</span><b class="n">${yen(x.we)}</b><b class="w">${kw(x.we)}</b><span class="mut">4인 ${won(kr(x.we*4))}</span></p></div><p>${x.f}. ${x.d}</p><ul class="ho">${x.k.map(t=>`<li>${t}</li>`).join('')}</ul>${x.x?`<p class="mut">${x.x}</p>`:''}</div><div class="sc" data-p="d-b"><dl class="fa">${GD[x.id].f.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div><dt>전화</dt><dd>${x.tel}</dd></div></dl></div><div class="sc" data-p="d-c">${(GD[x.id].r||[]).map((v,i)=>`<div class="rb"><span>${RL[i]}</span><i style="--w:${v*20}%"></i><span class="n">${v.toFixed(1)}</span></div>`).join('')}${GD[x.id].r?'':`<p class="n" style="font-size:44px;line-height:1">★ ${GD[x.id].t.toFixed(1)}</p>`}<p class="mut">${GD[x.id].r?'자란':'라쿠텐'} 후기 ${GD[x.id].n}건</p><p class="pm">${GD[x.id].g}</p><p class="pm m">${GD[x.id].b}</p></div><div class="act"><div class="row fill">${Array.from({length:D},(_,i)=>`<button data-cg="${x.id}" data-i="${i}" aria-pressed="${S.g[i]===x.id}">${i+1}일차</button>`).join('')}</div><div class="row fill"><button class="btn go" data-hw="${x.id}">예약하기</button><a class="btn" target="_blank" rel="noopener" href="${NAV(x.j,'driving')}">길안내</a><button data-qrs="${x.n}" data-u="${Q(x.j)}">QR</button></div></div>`
  :k==='h'?hd(x.im,x.cap)+`<div class="sc"><h2>${x.n}</h2><p class="mut">${x.f}</p><div class="pp nk"><p><span class="mut">1인 1박</span><b class="n">${won(x.w/2)}</b></p><p><span class="mut">4인 ${N}박</span><b class="n">${won(x.w*2*N)}</b></p></div><p>${x.a==='텐진'?'공항버스 30분, 500엔':'공항버스 15분, 400엔 (하카타역)'}</p><p>${x.ad}</p><p>${x.ph}</p></div><div class="act"><button data-h="${x.id}" aria-pressed="${x.id===S.hotel}">${x.id===S.hotel?'선택됨':'이 숙소로 선택'}</button><div class="row fill"><a class="btn go" target="_blank" rel="noopener" href="${x.u}">트립닷컴 예약</a><a class="btn" target="_blank" rel="noopener" href="${DIR(APT,x.j)}">길찾기</a><button data-qrs="${x.n}" data-u="${Q(x.j)}">QR</button></div></div>`
  :hd(x.im,x.cap||'참고 사진')+`<div class="sc"><h2>${x.n}</h2><p class="mut">${x.f}</p><div class="pp nk"><p><span class="mut">1인</span><b class="n">${yen(x.y)}</b><b class="w">${kw(x.y)}</b></p><p><span class="mut">4인</span><b class="n">${yen(x.y*4)}</b><b class="w">${kw(x.y*4)}</b></p></div><p>${FD[x.id].d}</p><ul class="mn">${FD[x.id].m.map(t=>`<li>${t}</li>`).join('')}</ul><dl class="fa"><div><dt>위치</dt><dd>${x.a}</dd></div>${FD[x.id].f.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div><dt>간판</dt><dd lang="ja">${x.j}</dd></div></dl></div><div class="act"><div class="row fill">${Array.from({length:N},(_,i)=>`<button data-cf="${x.id}" data-k="${k}" data-i="${i}" aria-pressed="${S[k][i]===x.id}">${i+1}일차 ${k==='f'?'저녁':'2차'}</button>`).join('')}</div><div class="row fill">${x.u?`<a class="btn go" target="_blank" rel="noopener" href="${x.u}">예약·메뉴</a>`:''}<a class="btn${x.u?'':' go'}" target="_blank" rel="noopener" href="${Q(x.j)}">지도·메뉴</a><a class="btn" target="_blank" rel="noopener" href="${NAV(x.j,'transit')}">길안내</a><button data-qrs="${x.n}" data-u="${Q(x.j)}">QR</button></div></div>`;
  if(k==='c')pane('d');if(same)$('v-d').querySelector('.sc').scrollTop=top};
 dv();
 document.querySelectorAll('[data-pre]').forEach(e=>{const p=PRE[e.dataset.pre],g=N===3?p.g3:N===1?['',p.g[2]]:p.g;e.setAttribute('aria-pressed',S.hotel===p.hotel&&S.car===p.car&&S.air===p.air&&Array.from({length:D},(_,i)=>(S.g[i]||'')===(g[i]||'')).every(Boolean)&&S.f.slice(0,N).join()===p.f.slice(0,N).join())});
 const BL=L.filter(x=>x.links.length);const DN=BL.filter(x=>S.ok[x.key]).length+' / '+BL.length;$('done').textContent=BL.length?DN:'';
 const gs=[...new Set(S.g.slice(0,D))].map(id=>by(C,id)?.n).filter(Boolean).join(', ');MENU.forEach(m=>m[2]={cost:T?won(T/4):'',plan:S.date?lab(0).split(' ')[0]+' ~ '+lab(N).split(' ')[0]:'',fx:r1(S.rate)+'원',way:S.car?ride(by(C,S.g.find(Boolean))):'',golf:gs,stay:HT?h.n:'',food:S.f.slice(0,N).map(i=>by(F,i)?.n).filter(Boolean)[0]||'',entry:S.qr.some(Boolean)?S.qr.filter(Boolean).length+' / 4명':'',book:BL.length?DN:''}[m[0]]||'');menu();
 $('books').innerHTML=!BL.length?'<div class="row fill"><button data-v="golf">골프장</button><button data-v="stay">숙소</button><button data-v="food">맛집</button></div>':BL.map(x=>`<div class="bk${S.ok[x.key]?' done':''}"><input type="checkbox" id="ok-${x.key}" data-ok="${x.key}" aria-label="${x.n} 예약 완료"${S.ok[x.key]?' checked':''}><div><h3>${x.n}</h3><p class="mut">${x.sub}</p></div>${x.p?`<button data-hw="${x.p.c.id}">예약</button>`:`<a class="btn" target="_blank" rel="noopener" href="${x.links[0][1]}">${x.links[0][0]==='지도'?'지도':'예약'}</a>`}<input type="number" inputmode="numeric" min="0" id="re-${x.key}" data-re="${x.key}" aria-label="${x.n} 실제 4인 금액(원)" placeholder="${(Math.round(x.est/1000)*1000).toLocaleString('ko-KR')}" value="${S.real[x.key]||''}"></div>`).join('');
 ['days','ways','hx','hows','v-d'].forEach(i=>addKw($(i)));
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
}
const MP={home:'tower',map:'saitozaki',split:'yatai',plan:'momochi',cost:'futami',golf:'nijo',stay:'miyako',food:'motsu3',book:'hakata',how:'kokusai',way:'subway',fx:'donki',entry:'airport',near:'canal',run:'ohori',info:'umi'};
const MENU=[['home','첫 화면'],['plan','일정'],['cost','금액'],['golf','골프장'],['stay','숙소'],['food','맛집'],['book','예약 현황'],['split','정산'],['how','예약 방법'],['map','지도'],['way','가는 길'],['fx','환율'],['entry','일본 입국'],['near','주변'],['run','러닝'],['info','사진 출처']],TB={};
let V={v:'home',d:''},MI=0;
const MT=()=>MENU.map(([v,n,s])=>`<button class="pt" data-v="${v}"${V.v===v?' aria-current="page"':''}>${MI?`<img decoding="async" src="img/s/${MP[v]}.webp" alt="">`:'<img alt="">'}<b>${n}</b><span class="s">${s||''}</span></button>${v==='food'||v==='entry'?'<div class="sp"></div>':''}`).join('');
function menu(){$('qk').innerHTML=[['plan','M5 5h14v15H5zM5 10h14M9 3v4M15 3v4'],['map','M12 21s7-6.5 7-11.5a7 7 0 10-14 0C5 14.5 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5'],['book','M6 4h12v17l-6-4-6 4zM9.5 10l2 2 3.5-4'],['split','M4 7h16v11H4zM4 11h16M8 15h3'],['fx','M6 4l6 8 6-8M12 12v8M7 13h10M7 17h10']].map(([v,p])=>`<button data-v="${v}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${{plan:'일정',map:'지도',book:'예약',split:'정산',fx:'환율'}[v]}</button>`).join('');;if($('app').classList.contains('open')&&$('q')?.value)return;$('menu').className='';$('menu').innerHTML='<div class="mh"><button class="x" id="mx" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><input id="q" type="search" placeholder="검색" aria-label="검색" autocomplete="off" enterkeyhint="search"></div>'+MT()}
const SY={map:'지도 위치 거리 어디',split:'정산 더치페이 엔빵 1/n 나누기 돈 계산 총무',plan:'일정 스케줄 날짜 시간표',cost:'금액 비용 돈 총액 항공 비행기 인원 렌탈클럽',golf:'골프장 코스 라운드 그린피',stay:'숙소 호텔 온천',food:'맛집 식당 저녁 술집 이자카야 음식',book:'예약현황 예약확인 체크',how:'예약방법 전화 일본어 통화',way:'가는길 교통 버스 지하철 택시 렌터카 전용차 기차 네비 내비 길찾기 지도 공항',fx:'환율 엔 엔화 원화 환전',entry:'일본입국 여권 입국심사 세관 qr 비짓재팬 visitjapan',near:'주변 관광 쇼핑 편의점 약국 atm',run:'러닝 달리기 조깅',info:'사진출처 조회일'};
const ns=t=>String(t||'').toLowerCase().replace(/<[^>]+>|[\s·,.()'’-]/g,'');
function find(v){const q=ns(v),M=$('menu');if(!q){M.querySelector('#q').value='';M.querySelectorAll('.pt,.no,.sp').forEach(e=>e.remove());M.classList.remove('fd');M.insertAdjacentHTML('beforeend',MT());return}
 const A=[];const add=(nm,ex,h)=>{const a=ns(nm).indexOf(q),b=ns(ex).includes(q);if(a>=0||b)A.push([a===0?0:a>0?1:2,h])};
 const tl=(at,im,x,sub,t)=>`<button class="pt" ${at}>${im?`<img loading="lazy" decoding="async" src="img/s/${im}.webp" alt="">`:''}<b>${x}</b><span class="s">${sub}</span></button>`;
 MENU.forEach(([k,n])=>add(n,SY[k],tl(`data-v="${k}"`,MP[k],n,'')));
 C.forEach(c=>add(c.n,'골프장 '+c.y+c.f+c.d+c.j,tl(`data-d="c:${c.id}"`,c.id,c.n,'골프장 '+kw(c.wd))));
 H.forEach(h=>add(h.n,'숙소 호텔 '+h.f+h.ad+h.a,tl(`data-d="h:${h.id}"`,h.im,h.n,'숙소 '+won(h.w/2))));
 [[F,'f','맛집'],[B,'b','술집']].forEach(([L,k,t])=>L.forEach(x=>add(x.n,t+x.f+x.a+x.j+FD[x.id].d+FD[x.id].m.join(),tl(`data-d="${k}:${x.id}"`,x.im,x.n,t+' '+kw(x.y)))));
 [[SH,'쇼핑'],[SE,'관광']].forEach(([L,t])=>L.forEach(x=>add(x.n,t+x.j+x.f,`<a class="pt" target="_blank" rel="noopener" href="${Q(x.j)}">${x.im?`<img loading="lazy" decoding="async" src="img/s/${x.im}.webp" alt="">`:''}<b>${x.n}</b><span class="s">${t}</span></a>`)));
 M.querySelectorAll('.pt,.no,.sp').forEach(e=>e.remove());M.classList.add('fd');M.scrollTop=0;M.insertAdjacentHTML('beforeend',A.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')||'<p class="no">결과 없음</p>')}
document.addEventListener('input',e=>{if(e.target.id==='q')find(e.target.value)});
document.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'&&!e.isComposing){const p=$('menu').querySelector('.pt');if(e.target.value&&p)p.click()}});
function pane(v){document.querySelectorAll(`[data-p^="${v}-"]`).forEach(p=>p.hidden=p.dataset.p!==v+'-'+TB[v])}
function tabs(v,L){$('tb-'+v).hidden=!L.length;if(!L.length)return;if(!L.some(x=>x[0]===TB[v]))TB[v]=L[0][0];const e=$('tb-'+v),x=e.scrollLeft;e.innerHTML=L.map(([k,n])=>`<button data-tb="${v}" data-t="${k}" aria-pressed="${k===TB[v]}">${n}</button>`).join('');e.scrollLeft=x;pane(v)}
function show(top){const A0=$('app');A0.classList.toggle('home',V.v==='home');A0.classList.remove('open');$('mb').setAttribute('aria-expanded','false');MENU.forEach(([v])=>$('v-'+v).hidden=v!==V.v);$('v-d').hidden=!V.d;$('ttl').textContent=V.v==='home'?'후쿠오카 골프 4인':MENU.find(m=>m[0]===V.v)[1];
 for(const e of A0.children)if(!['menu','scrim','v-d','toast'].includes(e.id))e.inert=!!V.d;
 if(top&&!V.d)$('v-'+V.v).querySelectorAll('.sc').forEach(e=>e.scrollTop=0);menu();if(V.v==='map'&&!V.d)drawMap();const t=$('tb-'+V.v)?.querySelector('[aria-pressed=true]');if(t)t.scrollIntoView({inline:'center',block:'nearest'})}
function nav(v,d,t){if(t!=null)TB[v]=t;const ch=V.v!==v||V.d!==(d||'');V={v,d:d||''};if(ch)try{history.pushState({...V,t:TB[v]},'')}catch(e){}if(d)TB.d='a';draw();show(!d);if(d)$('v-d').querySelector('.sc').scrollTop=0}
addEventListener('popstate',e=>{const s=e.state;V=s&&s.v?{v:s.v,d:s.d||''}:{v:'home',d:''};if(s&&s.t)TB[V.v]=s.t;draw();show()});
const sib=()=>[...document.querySelectorAll('#'+({c:'courses',h:'hotels',f:'foods',b:'bars-l'})[V.d[0]]+' [data-d]')].map(e=>e.dataset.d);
const step=n=>{if(V.d){const L=sib(),d=L[L.indexOf(V.d)+n];if(!d)return;V={...V,d};try{history.replaceState({...V,t:TB[V.v]},'')}catch(e){}draw();$('v-d').querySelector('.sc').scrollTop=0;return}
 const B=[...document.querySelectorAll(`#v-${V.v} .tabs button`)],x=B[B.findIndex(b=>b.getAttribute('aria-pressed')==='true')+n];if(x)x.click()};
$('v-home').addEventListener('scroll',e=>$('app').classList.toggle('dn1',e.target.scrollTop>110),{passive:true});
let t0;$('app').addEventListener('touchstart',e=>{const t=e.touches[0];t0=e.touches.length>1||t.clientX<28||e.target.closest('.tabs,input,select,#menu')?null:[t.clientX,t.clientY]},{passive:true});
$('app').addEventListener('touchend',e=>{if(!t0)return;const t=e.changedTouches[0],x=t.clientX-t0[0],y=t.clientY-t0[1];t0=null;if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(y))step(x<0?1:-1)},{passive:true});
const mo=o=>{if(o&&!MI){MI=1;menu()}$('app').classList.toggle('open',o);if(!o&&$('q')?.value)find('');$('mb').setAttribute('aria-expanded',o);(o?$('mx'):$('mb')).focus({preventScroll:true})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')){if($('app').classList.contains('open'))mo(false);else if(V.d)nav(V.v)}});
const conv=id=>{const o=id==='cy'?'cw':'cy',v=+$(id).value.replace(/[^\d]/g,''),k=num(S.rate)/100;if(!v){$(o).value='';return}$(id).value=v.toLocaleString('ko-KR');$(o).value=Math.round(id==='cy'?v*k:v/k).toLocaleString('ko-KR')};
document.addEventListener('input',e=>{if(e.target.id==='cy'||e.target.id==='cw')conv(e.target.id)});
const p1=()=>last.T?', 1인 '+won(last.T/4):'';let rq;
const go=f=>{const id=document.activeElement?.id;f();draw();if(id)$(id)?.focus({preventScroll:true})};
let tt;const toast=m=>{$('toast').textContent=m;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,1800)};
async function copy(t,m){try{await navigator.clipboard.writeText(t);toast(m)}catch(e){$('txt').value=t;$('cpd').showModal();$('txt').select()}}
document.addEventListener('click',e=>{if(e.target.id==='scrim')return mo(false);const b=e.target.closest('button');if(!b)return;const d=b.dataset,i=+d.i;
 if(b.id==='mb')return mo(true);if(b.id==='sb'){mo(true);return $('q').focus()}if(b.id==='mx')return mo(false);if(b.id==='bk')return nav(V.v);if(d.hw){S.hc=d.hw;return nav('how','',by(C,d.hw).ko?'k':'j')}if(d.v){if(d.v==='home')$('v-home').scrollTop=0;return nav(d.v,'',d.t)}if(d.d)return nav(V.v,d.d);
 if(d.fx)return go(()=>S.fx=d.fx==='m'?S.rate:0);
 if(d.tb){TB[d.tb]=d.t;if(d.tb==='map')setTimeout(drawMap);document.querySelectorAll(`[data-tb=${d.tb}]`).forEach(x=>x.setAttribute('aria-pressed',x===b));pane(d.tb);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});const s=b.closest('.view').querySelector('.sc:not([hidden])');if(s)s.scrollTop=0;return}
 if(d.pre){const p=PRE[d.pre];go(()=>{S.out=S.out||'TW231';S.back=S.back||'TW236';S.lunch=S.lunch||3000;S.drink=S.drink||2000;S.hotel=p.hotel;S.car=p.car;S.air=p.air;S.g=S.nights===3?[...p.g3]:S.nights===1?['',p.g[2],'','']:[...p.g];S.f=[...p.f]})}
 else if(d.tx){$('dt').textContent=d.tx+' までお願いします';$('dlg').showModal()}
 else if(d.sp){try{const u=new SpeechSynthesisUtterance(d.sp);u.lang='ja-JP';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('ja'));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
 else if(b.id==='dc')$('dlg').close();else if(b.id==='cpx')$('cpd').close();
 else if(d.cp){navigator.clipboard.writeText(d.cp).then(()=>{b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1200)}).catch(()=>{b.textContent='길게 눌러 복사'})}
 else if(d.qr)go(()=>S.qr[d.qr]=S.qr[d.qr]?0:1);
 else if(d.sort)go(()=>S.sort=d.sort);
 else if(d.h){go(()=>S.hotel=S.hotel===d.h?'':d.h);toast((S.hotel?'선택':'해제')+p1())}
 else if(d.cg){go(()=>S.g[i]=S.g[i]===d.cg?'':d.cg);toast((i+1)+'일차 '+(S.g[i]?'선택':'해제')+p1())}
 else if(d.cf){go(()=>S[d.k][i]=S[d.k][i]===d.cf?'':d.cf);toast((i+1)+'일차 '+(S[d.k][i]?'선택':'해제')+p1())}
 else if(d.jp){const x=last.L.find(l=>l.key===d.jp),t=dt(x.p.i);copy(`${x.p.c.j} ご担当者様\n\n韓国から4名でプレーを希望しております。\n日付: ${S.date?`${t.getFullYear()}年${t.getMonth()+1}月${t.getDate()}日`:'〇月〇日'}\n人数: 4名(1組)\nプレー: 18ホール セルフ・カート付${S.clubs>0?'\nレンタルクラブ: '+S.clubs+'セット':''}\n\n予約可能なスタート時間と、税込の総額(1名あたり)を教えてください。\nよろしくお願いいたします。`,'일본어 문의문 복사됨')}
 else if(b.id==='rs'){clearTimeout(rq);if(b.dataset.y){delete b.dataset.y;b.textContent='모두 비우기';go(()=>{S={...S0(),fx:S.fx}});toast('비움')}else{b.dataset.y=1;b.textContent='한 번 더 누르면 비움';rq=setTimeout(()=>{delete b.dataset.y;b.textContent='모두 비우기'},3000)}}
  else if(b.id==='copy')copy(`후쿠오카 골프 4인\n${lab(0)} ~ ${lab(S.nights)}\n\n`+last.L.map(x=>`${x.n} (${x.sub}) ${won(x.v)}`).join('\n')+`\n\n4인 ${won(last.T)}\n1인 ${won(last.T/4)}`,'복사됨');
});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.m)go(()=>S[d.m]=d.m==='nights'?+t.value:t.value);else if(d.b)go(()=>S.b[d.b]=t.value);else if(d.g)go(()=>{S.g[d.g]=t.value;if(t.value)S.hc=t.value});else if(d.t)go(()=>S.t[d.t]=t.value);else if(d.f)go(()=>S.f[d.f]=t.value);else if(d.ok)go(()=>S.ok[d.ok]=t.checked);else if(d.re)go(()=>S.real[d.re]=num(t.value));
 else if(t.id==='date'){go(()=>S.date=t.value)}else if(t.id==='nights')go(()=>S.nights=+t.value);
 else if(['car','air','out','back','hc','nc'].includes(t.id))go(()=>S[t.id]=t.value);
 else if(t.id==='rate'){const v=num(t.value);if(v>0)go(()=>S.fx=v)}
 else if(['flight','lunch','drink','clubs'].includes(t.id))go(()=>S[t.id]=num(t.value));
});
// 지도
let MA,ML,MW,MJ;
const PLC=[['후쿠오카',33.578,130.36],['이토시마',33.545,130.2],['다자이후',33.505,130.49],['무나카타',33.80,130.52],['이즈카',33.64,130.69],['기타큐슈',33.87,130.84],['가라쓰',33.44,129.97],['구루메',33.32,130.51]];
function drawMap(){if(!window.L||!window.LAND){if(!MJ){MJ=1;Promise.all([js('lib/leaflet.js'),js('lib/land.js')]).catch(()=>{MJ=0})}clearTimeout(MW);MW=setTimeout(()=>V.v==='map'&&drawMap(),200);return}
 const N=S.nights,h=(by(H,S.hotel)||H0),k=TB.map||'m';
 if(!MA){MA=L.map('map',{zoomControl:false,minZoom:9,maxZoom:15,zoomSnap:.25,maxBounds:[[32.7,129.2],[34.4,131.6]],maxBoundsViscosity:1}).setView([33.59,130.42],10);MA.attributionControl.setPrefix('Leaflet').addAttribution('© OpenStreetMap');
  L.polygon(LAND.map(r=>[r]),{weight:1,fillOpacity:1,className:'ld',interactive:false,renderer:L.svg({padding:1.5}),smoothFactor:.5}).addTo(MA);
  PLC.forEach(([n,a,b])=>L.marker([a,b],{interactive:false,icon:L.divIcon({className:'ml',html:n,iconSize:[80,16]})}).addTo(MA));ML=L.layerGroup().addTo(MA)}
 MA.invalidateSize();ML.clearLayers();$('mc').hidden=true;
 const P=[],pin=(to,p,im,n,on,sub)=>P.push({to,p,im,n,on,sub}),g=S.g.slice(0,N+1),A0=[33.5859,130.4507];
 if(k==='m'){const seen=new Set;g.forEach((id,i)=>{const c=by(C,id);if(c&&!seen.has(id)){seen.add(id);pin('c:'+id,GP[id],id,c.n,1,g.map((x,j)=>x===id?j+1+'일차':'').filter(Boolean).join(', '))}});if(h.id)pin('h:'+h.id,GP[h.id],h.im,h.n,1,'숙소');pin('',A0,'airport','후쿠오카공항',0,'국제선')}
 if(k==='c')C.forEach(c=>pin('c:'+c.id,GP[c.id],c.id,c.n,g.includes(c.id),'공항 '+c.min+'분, '+kw(c.wd)));
 if(k==='h')H.forEach(x=>pin('h:'+x.id,GP[x.id],x.im,x.n,x.id===S.hotel,x.f));
 if(k==='s'||k==='t'){(k==='s'?SH:SE).forEach(x=>pin('x:'+x.j,x.p,x.im,x.n,0,x.f));if(h.id)pin('h:'+h.id,GP[h.id],h.im,h.n,1,'숙소')}
 if(k==='m'&&h.id)P.filter(x=>x.to[0]==='c').forEach(x=>L.polyline([GP[h.id],x.p],{color:'#23733a',weight:2,dashArray:'2 7',interactive:false}).addTo(ML));
 P.forEach(x=>{const z=x.on?50:42;L.marker(x.p,{title:x.n,alt:x.n,zIndexOffset:x.on?500:0,icon:L.divIcon({className:'mk'+(x.on?' on':'')+(x.im?'':' dot'),html:x.im?`<img src="img/s/${x.im}.webp" alt="">`:x.n.slice(0,2),iconSize:[z,z]})}).on('click',()=>card(x)).addTo(ML)});
 MA.fitBounds(L.latLngBounds(P.map(x=>x.p)),{padding:[40,40],maxZoom:14,animate:false});
 function card(x){const j=x.to[0]==='x'?x.to.slice(2):x.to?by({c:C,h:H}[x.to[0]],x.to.slice(2)).j:APT,km=KM(GP[h.id],x.p);
  $('mc').innerHTML=`${x.im?`<img loading="lazy" decoding="async" src="img/s/${x.im}.webp" alt="">`:'<span></span>'}<div><h3>${x.n}</h3><p class="mut">${x.sub}${!h.id||x.to==='h:'+h.id?'':', 숙소에서 직선 '+(km<10?km.toFixed(1):Math.round(km))+'km'}</p></div><div class="row fill">${/^[ch]:/.test(x.to)?`<button data-d="${x.to}">자세히</button>`:''}<a class="btn go" target="_blank" rel="noopener" href="${NAV(j,km<1.5?'walking':x.to[0]==='c'?'driving':'transit')}">길안내</a></div>`;$('mc').hidden=false;MA.invalidateSize();MA.panTo(x.p)}}
// 정산: 이 휴대폰에만 저장
let SP={n:['','','',''],x:[],u:'Y',p:0,w:[1,1,1,1]};try{const o=JSON.parse(localStorage.getItem('fukuoka-split'));if(o&&Array.isArray(o.x)&&Array.isArray(o.n))SP={...SP,...o}}catch(e){}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nmo=i=>SP.n[i]||i+1+'번',W0=v=>Math.round(v).toLocaleString('ko-KR')+'원';
const settle=()=>{const b=[0,0,0,0];let t=0;SP.x.forEach(x=>{const v=x.u==='Y'?kr(x.a):x.a,k=x.w.reduce((a,c)=>a+c,0);t+=v;b[x.p]+=v;x.w.forEach((c,i)=>{if(c)b[i]-=v/k})});
 const R=[],q=b.map((v,i)=>[v,i]);for(let n=0;n<8;n++){q.sort((a,c)=>a[0]-c[0]);const lo=q[0],hi=q[3],m=Math.min(-lo[0],hi[0]);if(m<5)break;R.push([lo[1],hi[1],Math.round(m/10)*10]);lo[0]+=m;hi[0]-=m}return {t,R}};
function split(){try{localStorage.setItem('fukuoka-split',JSON.stringify(SP))}catch(e){}
 const {t,R}=settle();$('sr').innerHTML=!SP.x.length?'':`<div class="sum" style="margin-top:0"><p>쓴 돈<br><b class="n">${W0(t).replace('원','<span>원</span>')}</b></p><p>1인<br><b class="n">${W0(t/4).replace('원','<span>원</span>')}</b></p></div>`+R.map(([a,b,v])=>`<div class="sr"><b>${esc(nmo(a))} → ${esc(nmo(b))}</b><b class="n">${W0(v)}</b></div>`).join('')+(R.length?'<button id="scp" style="width:100%;margin-top:10px">정산 내용 복사</button>':'');
 document.querySelectorAll('[data-su]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.su===SP.u));
 const bt=(k,f)=>[0,1,2,3].map(i=>`<button data-${k}="${i}" aria-pressed="${f(i)}">${esc(nmo(i))}</button>`).join('');$('sp').innerHTML=bt('sp',i=>SP.p===i);$('sw').innerHTML=bt('sw',i=>!!SP.w[i]);
 $('sl').innerHTML=SP.x.map((x,i)=>`<div class="sr"><div><b>${esc(x.t||'지출')}</b><p class="mut">${esc(nmo(x.p))} 냄${x.w.every(Boolean)?'':', '+x.w.map((c,j)=>c?esc(nmo(j)):'').filter(Boolean).join(' ')}</p></div><div style="text-align:right"><b class="n">${x.u==='Y'?yen(x.a):W0(x.a)}</b>${x.u==='Y'?`<p class="mut">${W0(kr(x.a))}</p>`:''}</div><button data-sd="${i}" aria-label="삭제">✕</button></div>`).join('');
 if(!$('sn').children.length)$('sn').innerHTML=[0,1,2,3].map(i=>`<input data-sn="${i}" maxlength="8" placeholder="${i+1}번" value="${esc(SP.n[i])}" aria-label="${i+1}번 이름" autocomplete="off">`).join('')}
document.addEventListener('input',e=>{const i=e.target.dataset?.sn;if(i!=null){SP.n[i]=e.target.value.trim();split()}if(e.target.id==='sa'){const v=e.target.value.replace(/\D/g,'').slice(0,9);e.target.value=v?(+v).toLocaleString('ko-KR'):''}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.su){SP.u=d.su;split()}else if(d.sp){SP.p=+d.sp;split()}else if(d.sw){SP.w[d.sw]=SP.w[d.sw]?0:1;if(!SP.w.some(Boolean))SP.w[d.sw]=1;split()}
 else if(b.id==='sadd'){const a=+$('sa').value.replace(/\D/g,'');if(!a){$('sa').focus();return toast('금액을 입력하세요')}SP.x.unshift({t:$('st').value.trim(),a,u:SP.u,p:SP.p,w:[...SP.w]});$('st').value=$('sa').value='';SP.w=[1,1,1,1];split();toast('추가됨')}
 else if(d.sd){const x=SP.x.splice(d.sd,1)[0];split();toast((x.t||'지출')+' 삭제됨')}
 else if(b.id==='scp'){const {t,R}=settle();copy(`후쿠오카 정산\n쓴 돈 ${W0(t)}, 1인 ${W0(t/4)}\n\n`+R.map(([a,c,v])=>`${nmo(a)} → ${nmo(c)} ${W0(v)}`).join('\n'),'복사됨')}
 else if(d.qrs)qrs(d.qrs,d.u);else if(b.id==='qrx')$('qrd').close();else if(b.id==='pimg')poster();else if(b.id==='pics')ics()});
// QR: 일행이 카메라로 비추면 구글 지도가 열린다
function qrs(n,u){try{const q=qrcode(0,'M');q.addData(u);q.make();const k=q.getModuleCount(),c=$('qrc'),x=c.getContext('2d');c.width=c.height=(k+8)*6;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let r=0;r<k;r++)for(let i=0;i<k;i++)if(q.isDark(r,i))x.fillRect((i+4)*6,(r+4)*6,6,6);$('qrt').textContent=n;$('qrd').showModal()}catch(e){toast('QR을 만들 수 없음')}}
// 일정: 달력 파일과 사진 저장
const rows=()=>[...document.querySelectorAll('#days .day')].map((d,i)=>({i,r:[...d.querySelectorAll('li')].map(l=>({t:l.querySelector('time').textContent,n:(l.querySelector('div>button')||l.querySelector('b')).textContent,s:(l.querySelector('.mut')?.textContent||''),d:l.querySelector('.th')?.dataset.d}))}));
// 휴대폰에서 사진은 공유 창으로 열어 사진첩 저장이나 카톡 전송을 고르게 한다. 안 되면 내려받기
async function save(name,blob){if(blob.type==='image/png'&&matchMedia('(pointer:coarse)').matches)try{const f=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}try{{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}toast('저장됨')}catch(e){toast('저장하지 못함')}}
const icsText=()=>{const z=n=>String(n).padStart(2,'0'),T=(i,t)=>{const d=dt(i),[h,m]=t.split(':').map(Number),u=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),h-9,m));return u.getUTCFullYear()+z(u.getUTCMonth()+1)+z(u.getUTCDate())+'T'+z(u.getUTCHours())+z(u.getUTCMinutes())+'00Z'},E=t=>t.replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n'),fold=l=>{const o=[];let c='',n=0;for(const ch of l){const w=new TextEncoder().encode(ch).length;if(n+w>73){o.push(c);c=' ';n=1}c+=ch;n+=w}o.push(c);return o.join('\r\n')};
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//fukuoka-golf//KO','CALSCALE:GREGORIAN'];rows().forEach(({i,r})=>r.forEach((e,k)=>{const nx=r[k+1]?.t;L.push('BEGIN:VEVENT','UID:'+iso(dt(i))+'-'+k+'@fukuoka-golf','DTSTAMP:'+T(i,e.t),'DTSTART:'+T(i,e.t),'DTEND:'+(nx&&nx>e.t?T(i,nx):T(i,P2(Math.min(1439,TM(e.t)+90)))),'SUMMARY:'+E(e.n),...(e.s?['DESCRIPTION:'+E(e.s)]:[]),...(/출발|티오프/.test(e.n)||/^[fb]:/.test(e.d||'')?['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+E(e.n),'TRIGGER:-PT60M','END:VALARM']:[]),'END:VEVENT')}));L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n'};
const ics=()=>save('후쿠오카_골프_일정.ics',new Blob([icsText()],{type:'text/calendar'}));
const pic=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
async function posterCanvas(){try{await Promise.all([document.fonts.load('700 40px P','가'),document.fonts.load('500 30px P','가'),document.fonts.load('600 60px Num','0')])}catch(e){}
 const D=rows(),W=1080,HH=560+D.reduce((a,d)=>a+110+d.r.length*92,0)+60,c=document.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=HH;x.fillStyle='#fff';x.fillRect(0,0,W,HH);
 const fit=(im,X,Y,w,h,r)=>{if(!im)return;const k=Math.max(w/im.width,h/im.height),a=w/k,b=h/k;x.save();x.beginPath();x.roundRect(X,Y,w,h,r||0);x.clip();x.drawImage(im,(im.width-a)/2,(im.height-b)/2,a,b,X,Y,w,h);x.restore()},tx=(t,X,Y,f,col,al,mw)=>{x.font=f;x.fillStyle=col;x.textAlign=al||'left';if(mw&&x.measureText(t).width>mw){while(t&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);t+='…'}x.fillText(t,X,Y)};
 fit(await pic('img/tower.jpg'),0,0,W,480);const g=x.createLinearGradient(0,120,0,480);g.addColorStop(0,'#0a0f1a00');g.addColorStop(1,'#0a0f1ae6');x.fillStyle=g;x.fillRect(0,0,W,480);
 const n=S.nights;tx('후쿠오카 골프 4인',56,330,'700 52px P','#fff');tx(lab(0)+' ~ '+lab(n),56,390,'500 34px P','#fff');tx('1인 '+won(last.T/4),W-56,390,'700 46px P','#fff','right');
 let y=560;for(const d of D){tx(lab(d.i)+'요일',56,y+20,'700 42px P','#23733a');x.fillStyle='#dbe4e2';x.fillRect(56,y+44,W-112,2);y+=70;for(const e of d.r){tx(e.t,56,y+52,'600 42px Num,P','#0f2529');tx(e.n,200,y+38,'700 32px P','#0f2529','left',e.d?640:820);tx(e.s,200,y+76,'500 25px P','#53696d','left',e.d?640:820);if(e.d)fit(await pic(`img/s/${IMG(e.d)}.webp`),W-56-140,y+6,140,80,12);y+=92}y+=40}return c}
async function poster(){toast('사진 만드는 중');const c=await posterCanvas();c.toBlob(b=>b?save('후쿠오카_골프_일정.png',b):toast('만들지 못함'),'image/png')}
split();

$('date').min=$('date2').min=iso(new Date);$('car').innerHTML='<option value="">미정</option>'+Object.entries(CAR).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
$('cy').value='10,000';$('out').innerHTML=FO(OUT);$('back').innerHTML=FO(BACK);
try{history.replaceState({v:'home',d:''},'')}catch(e){}
draw();show();
// 엔 환율: 열 때마다 무료 공개 자료 두 곳을 읽어 날짜가 더 새로운 값을 쓴다. 둘 다 실패하면 저장된 환율을 그대로 쓴다
for(const u of['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/jpy.min.json','https://latest.currency-api.pages.dev/v1/currencies/jpy.min.json'])(async()=>{try{const q=await fetch(u);if(!q.ok)return;const o=await q.json(),r=Math.round(o.jpy.krw*1e4)/100;if(!(r>300&&r<3000)||!/^\d{4}-\d\d-\d\d$/.test(o.date||''))return;if(o.date>FX.d){FX={r,d:o.date};try{localStorage.setItem('fukuoka-fx',JSON.stringify(FX))}catch(e){}draw();split()}}catch(e){}})();

// 여권: 사진은 이 브라우저 안에서만 읽고, 어디로도 보내지 않는다
const PF=[['sur','성(영문)'],['giv','이름(영문)'],['no','여권번호'],['nat','국적'],['dob','생년월일'],['sex','성별'],['exp','만료일'],['job','직업'],['city','거주 도시']],PK='fukuoka-pass';
let pax=[{},{},{},{}],pi=0;try{const o=JSON.parse(localStorage.getItem(PK));if(Array.isArray(o)&&o.length===4)pax=o}catch(e){}
const psave=()=>{try{localStorage.setItem(PK,JSON.stringify(pax))}catch(e){}};
const pdraw=()=>{$('pi').innerHTML=pax.map((x,i)=>`<button data-pp="${i}" aria-pressed="${i===pi}">${i+1}번${x.no?' 입력됨':''}</button>`).join('');
 $('pax').innerHTML=PF.map(([k,n])=>`<div class="pf"><label for="pf-${k}">${n}</label><input id="pf-${k}" data-pf="${k}" autocomplete="off" autocapitalize="characters"><button data-pc="${k}" aria-label="${n} 복사">복사</button></div>`).join('');
 PF.forEach(([k])=>$('pf-'+k).value=pax[pi][k]||'');pwarn()};
const pwarn=()=>{const x=pax[pi].exp;if(/^\d{4}-\d\d-\d\d$/.test(x||'')&&x<iso(dt(S.nights))){$('pm').textContent='여권이 여행 전에 만료됨. 재발급 필요';$('pm').className='warn'}};
const js=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
let wk;const abs=u=>new URL(u,document.baseURI).href;
async function ocr(){if(wk)return wk;if(!window.Tesseract)await js('ocr/tesseract.min.js');if(!window.OCR_ENG)await js('ocr/eng.js');const d=Uint8Array.from(atob(window.OCR_ENG),c=>c.charCodeAt(0));
 const w=await Tesseract.createWorker([{code:'eng',data:d}],1,{workerPath:abs('ocr/worker.min.js'),corePath:abs('ocr/tesseract-core-simd-lstm.wasm.js'),cacheMethod:'none',gzip:true});
 await w.setParameters({tessedit_char_whitelist:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<',tessedit_pageseg_mode:'6'});return wk=w}
const NU=s=>s.replace(/[OQD]/g,'0').replace(/[IL]/g,'1').replace(/Z/g,'2').replace(/S/g,'5').replace(/B/g,'8').replace(/G/g,'6'),CK=s=>[...s].reduce((a,c,i)=>a+(c==='<'?0:/\d/.test(c)?+c:c.charCodeAt(0)-55)*[7,3,1][i%3],0)%10;
function mrz(text){const L=text.toUpperCase().split('\n').map(l=>l.replace(/[^A-Z0-9<]/g,'')).filter(l=>l.length>27);
 for(let i=0;i<L.length;i++){const m=L[i].match(/([A-Z0-9<]{9})([0-9A-Z])([A-Z0-9]{3})([0-9A-Z]{6})([0-9A-Z])([MFX<])([0-9A-Z]{6})([0-9A-Z])/);if(!m)continue;
  let no=m[1];const c1=+NU(m[2]);if(CK(no)!==c1){const t=no[0]+NU(no.slice(1));if(CK(t)===c1)no=t}
  const b=NU(m[4]),e=NU(m[7]),ok=CK(no)===c1&&CK(b)===+NU(m[5])&&CK(e)===+NU(m[8]);if(!/^\d{12}$/.test(b+e))continue;
  const yy=new Date().getFullYear()%100,D8=(x,f)=>((f||+x.slice(0,2)<=yy?'20':'19')+x.slice(0,2))+'-'+x.slice(2,4)+'-'+x.slice(4);
  const o={no:no.replace(/</g,''),nat:m[3].replace(/0/g,'O').replace(/1/g,'I'),dob:D8(b),sex:m[6]==='M'?'남성(M)':m[6]==='F'?'여성(F)':'',exp:D8(e,1)};
  const l1=(L[i-1]||'').replace(/0/g,'O').replace(/1/g,'I'),n=l1.match(/^.{0,3}?P[A-Z<]([A-Z]{3})([A-Z]+?)<+(.*)$/);if(n){o.sur=n[2];o.giv=n[3].split(/<<|<[KLCE]*<|<[KLCE]{2,}/)[0].replace(/</g,' ').replace(/\s+[KLCE]+$/,'').trim()}
  return{o,ok:ok&&!!o.sur}}
 return null}
async function readPass(f){const M=$('pm');M.className='mut';M.textContent='여권 읽는 중 (처음에는 10~30초)';const who=pi;
 try{const bm=await createImageBitmap(f),w=await Promise.race([ocr(),new Promise((_,no)=>setTimeout(()=>no(1),60000))]);let best=null;
  for(const rot of[0,90,270,180]){const s=rot%180,W0=s?bm.height:bm.width,H0=s?bm.width:bm.height;
   for(const cut of[.68,.5,0]){const k=1800/W0,cv=document.createElement('canvas');cv.width=1800;cv.height=Math.round(H0*(1-cut)*k);const x=cv.getContext('2d');x.filter='grayscale(1) contrast(1.35)';x.translate(0,-H0*cut*k);x.scale(k,k);x.translate(W0/2,H0/2);x.rotate(rot*Math.PI/180);x.drawImage(bm,-bm.width/2,-bm.height/2);
    const t=mrz((await w.recognize(cv)).data.text);if(t&&(!best||t.ok))best=t;if(best?.ok)break}
   if(best)break}
  if(!best)throw 0;Object.assign(pax[who],best.o);psave();if(who===pi)pdraw();if(!M.classList.contains('warn')){M.className=best.ok?'mut':'warn';M.textContent=best.ok?'입력 완료. 여권과 같은지 확인':'흐린 글자가 있음. 여권과 비교해 고치기'}
 }catch(e){M.className='warn';M.textContent=e===0?'아래 두 줄(<<<)이 다 나오게 밝은 곳에서 다시 찍기':'이 화면에서는 사진 읽기가 안 됨. 직접 입력'}}
$('pf-file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)readPass(f)});
document.addEventListener('input',e=>{const k=e.target.dataset.pf;if(k){pax[pi][k]=e.target.value.trim();psave()}});
const cp=async(t,b)=>{try{await navigator.clipboard.writeText(t);const o=b.textContent;b.textContent='복사됨';setTimeout(()=>b.textContent=o,1200)}catch(e){$('pm').textContent='글자를 길게 눌러 복사'}};
$('v-entry').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.pp){pi=+d.pp;$('pm').className='mut';$('pm').textContent='';pdraw()}else if(d.pc)cp(pax[pi][d.pc]||'',b);
 else if(b.id==='pdel'){pax[pi]={};psave();pdraw();$('pm').className='mut';$('pm').textContent='지움'}
 else if(b.id==='pall'){const h=(by(H,S.hotel)||H0);cp(PF.map(([k,n])=>n+': '+(pax[pi][k]||'')).concat([S.date&&'도착일: '+iso(dt(0)),S.out&&'항공편: '+S.out,S.date&&'체류: '+S.nights+'박',h.id&&'숙소: '+h.zip+' '+h.ad+' / '+h.ph].filter(Boolean)).join('\n'),b)}});
pdraw();
}
