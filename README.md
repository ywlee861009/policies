# policies

케로스튜디오 공식 홈페이지와 앱별 정책 문서를 GitHub Pages로 공개한다.
공개 주소: https://ywlee861009.github.io/policies/

## 구조

```
<slug>/privacy/index.md      언어 자동 선택 진입점 (기존 주소, Play Console에 등록)
<slug>/privacy/ko/index.md   한국어판 (기준 문서)
<slug>/privacy/en/index.md   영문판 (번역 + 지역별 이용자 추가 조항)
<slug>/terms/index.md        이용약관 언어 자동 선택 진입점 (게시한 앱만)
<slug>/terms/ko/index.md     한국어 이용약관 (기준 문서)
<slug>/terms/en/index.md     영문 이용약관
index.html                   게임과 앱 소개, 스튜디오, 고객지원 (한국어·영어)
assets/studio/               홈페이지 전용 스타일, 동작, 이미지
documents/index.md           언어별 정책 문서 목록
```

| 앱 | slug | 처리방침 주소 (언어 자동 선택) |
|---|---|---|
| 통통 (Tongtong, `com.kero.reverence`) | `reverence` | https://ywlee861009.github.io/policies/reverence/privacy/ |
| 트리니티: 영웅 원정대 (`com.kero.brayne`) | `brayne` | https://ywlee861009.github.io/policies/brayne/privacy/ (영문 `en/`) |
| 아델린의 작은 가게 (Adeline's Little Shop, `com.kero.adeline`) | `adeline` | https://ywlee861009.github.io/policies/adeline/privacy/ (영문 `en/`) |
| Passing By (`com.kero.passingby`) | `passingby` | https://ywlee861009.github.io/policies/passingby/privacy/ (영문 `en/`) |
| Cubie (`com.kero.cubie`) | `cubie` | https://ywlee861009.github.io/policies/cubie/privacy/ (영문 `en/`) |
| DoIt! 사자성어 (`com.kero.idiom`) | `idiom` | https://ywlee861009.github.io/policies/idiom/privacy/ (영문 `en/`) |

홈페이지는 브라우저 언어를 사용하며 `?lang=ko` 또는 `?lang=en`으로 지정할 수 있다. 게임 소개에는 각 작품의 아트와 Google Play 등록 이미지를 사용한다. 한국어 전용 사자성어 자료와 글자가 없는 통통 스크린샷은 양쪽 언어에서 함께 쓴다.

통통의 게임 소개 페이지는 https://ywlee861009.github.io/policies/reverence/ 이다. `reverence/index.html`, `game.js`, `game.css`, `images/`로 구성되며 브라우저 언어를 따르거나 `?lang=ko`처럼 언어를 지정할 수 있다.
통통의 이용약관은 https://ywlee861009.github.io/policies/reverence/terms/ 이다.
두 문서는 7개 언어를 지원하며 로컬 저장, Google Play 업데이트, Firebase Analytics와 Crashlytics 및 수집 설정을 설명한다.

BRAYNE (트리니티: 영웅 원정대)의 Play Console 서비스 약관 URL은
https://ywlee861009.github.io/policies/brayne/terms/ 이다.
브레인 개인정보 처리방침과 이용약관은 `ko`, `en`, `hi`, `fr`, `es`, `ja`, `zh-hans` 7개 언어로 제공한다.

아델린의 작은 가게의 Play Console 서비스 약관 URL은
https://ywlee861009.github.io/policies/adeline/terms/ 이다.
아델린의 개인정보 처리방침과 이용약관은 `ko`, `en`, `hi`, `fr`, `es`, `ja`, `zh-hans` 7개 언어로 제공한다.
Android와 웹의 저장·백업, Android 보상 광고와 광고 ID, Google Play 업데이트를 설명한다.

Passing By의 Play Console 서비스 약관 URL은
https://ywlee861009.github.io/policies/passingby/terms/ 이다.
Passing By의 개인정보 처리방침과 이용약관은 앱과 같은 10개 언어를 지원한다.
고정 언어별 주소는 `passingby/privacy/<lang>/`와 `passingby/terms/<lang>/`이다.
코스별 일회성 구매·복원·환불, 타이머·알림, 로컬 여행 기록·기기 백업에 관한 앱 전용 약관이다.

Cubie의 Play Console 서비스 약관 URL은
https://ywlee861009.github.io/policies/cubie/terms/ 이다.
고정 한국어판은 `cubie/terms/ko/`, 영문판은 `cubie/terms/en/`이다.
3×3 큐브 연습, 카메라 스캔, 보상형 광고 및 풀이 기록에 관한 앱 전용 약관이다.

DoIt! 사자성어의 Play Console 서비스 약관 URL은
https://ywlee861009.github.io/policies/idiom/terms/ 이다.
고정 한국어판은 `idiom/terms/ko/`, 영문판은 `idiom/terms/en/`이다.
사자성어 퀴즈, 보상형 광고 힌트, 학습 기록과 알림에 관한 앱 전용 약관이다.

## 언어 선택

- Play Console에는 기존 `<slug>/privacy/` 주소 하나를 계속 등록한다.
- 진입점은 지원되는 `?lang=` 값을 우선 적용하고, 다음으로 브라우저의 우선 언어를 확인한다. 지원 언어와 일치하는 값이 없으면 영어로 연다.
- 지원 언어는 문서 경로별로 `_config.yml`에서 정한다. Passing By의 두 문서는 10개 언어를 지원하고, 통통, 브레인, 아델린의 두 문서는 각각 7개 언어를 지원한다. 기본값은 한국어·영어다. 앱 목록의 링크도 각 문서의 지원 언어에서 생성한다.
- 각 언어별 주소에서는 상단의 언어 링크를 사용해 직접 이동한다.
- JavaScript가 꺼져 있거나 로드되지 않아도 진입점에서 영어 전문과 지원 언어 목록을 읽을 수 있다. 영어 본문은 `en/index.md`에서 가져온다.
- 언어 선택에는 쿠키, 로컬 저장소, 외부 스크립트 또는 추가 네트워크 서비스를 사용하지 않는다. 기존 URL의 쿼리와 섹션 주소(`#…`)는 이동 시 유지한다.
- 이용약관의 `terms/` 진입점도 같은 언어 선택 스크립트와 본문 레이아웃을 사용한다. `terms-gateway`는 JavaScript 없이도 영문 약관 전문을 표시하며, 언어별 약관에서는 자동 이동하지 않는다.

언어 이동 회귀 검사는 `node --test scripts/privacy-language.test.mjs`로 실행한다.

## 규칙

1. **주소는 바꾸지 않는다.** 앱과 Play Console이 이 주소를 가리킨다. 저장소 이름과 폴더 이름을 바꾸면
   모든 앱의 링크가 깨진다.
2. **slug는 앱 ID(패키지명)의 마지막 단어로 짓는다.** 앱 제목은 바뀌지만 앱 ID는 스토어 게시 후 바꿀 수 없다.
3. **SDK를 넣거나 빼면 같은 날 함께 고친다.** 그 앱의 한국어·영문 처리방침, Play Console 데이터 보안 양식,
   처리방침의 공고일·시행일과 변경 이력. 한국어판만 고치고 영문판을 빠뜨리지 않는다.
4. **새 앱을 내면** 기존 앱 폴더를 복사해 그 앱이 쓰는 SDK 기준으로 고치고, `index.html` 소개, `documents/index.md` 목록과 이 README 표에
   한 줄을 추가한다.
5. 이 저장소는 공개 저장소다. 공개 정책·약관과 그 게시에 필요한 파일 외의 메모·초안·내부 자료는 넣지 않는다.
6. 이용약관을 변경하면 같은 날 한국어·영문, 공고일·시행일과 변경 이력을 함께 갱신한다. 앱의 실제 기능 및 소비자의 강행적 권리와 모순되는 내용을 넣지 않는다.
