<p align="center">
  <img src="assets/plugins-ko.png" alt="dsh-locale-ko를 설치한 DeepSeek Harness 플러그인 화면" width="100%">
</p>

<h1 align="center">dsh-locale-ko<br>DeepSeek Harness를<br>한국어로 씁니다.</h1>

<p align="center">
  DeepSeek Harness의 웹판과 데스크톱판을 한국어로 표시하는 플러그인입니다.
</p>

<p align="center">
  한국어 사전과 팩 구조를 먼저 만들어 공개한 <a href="https://github.com/sayho-pm/dsh-locale-pack">dsh-locale-pack</a>의 Seho(sayho-pm) 님과<br>
  하네스를 오픈소스로 공개한 <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness</a> 제작진께 감사드립니다.
</p>

<p align="center">
  DeepSeek의 공식 프로젝트가 아닌 커뮤니티 플러그인입니다.
</p>

<p align="center">
  <a href="#지원-버전"><img src="https://img.shields.io/badge/DSH-verified%200.2.2--rc.5-1f6feb" alt="확인한 버전: DSH 0.2.2-rc.5"></a>
  <a href="#번역-범위"><img src="https://img.shields.io/badge/UI-4%2C429%20keys-2da44e" alt="UI 사전: 4,429개 키"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MITNC--1.0-lightgrey" alt="라이선스: MITNC-1.0"></a>
</p>

<p align="center">
  <a href="#설치">설치</a> · <a href="#번역-범위">번역 범위</a> · <a href="#표시-패치">표시 패치</a> ·
  <a href="#업데이트와-제거">업데이트와 제거</a> · <a href="#확인한-범위">확인한 범위</a>
</p>

## 설치

**DSH 0.3.0-rc.2**에서는 한국어 팩 0.7.4의 사전만 사용하세요. 웹판은 `dsh plugin --profile web add github:Burntgogi/dsh-locale-ko#main`으로 설치합니다. Windows 앱에서는 아래 설치 절차의 패키지 주소를 `github:Burntgogi/dsh-locale-ko#main`으로 바꾸세요. main은 개발 중인 버전입니다. 이전 버전용 표시 패치는 실행하지 마세요.

채팅, 세션 패널, 재시작 후 세션 복구, 소리 내어 읽기 등 169개 문구를 추가했습니다. 일부 새 기능과 앱 메뉴는 영어로 표시될 수 있습니다.

DSH 0.2.2-rc.5에서는 한국어 팩 `v0.7.3`을 사용하세요. 웹판과 Windows 앱은 각각의 프로필에 설치하므로 둘 다 사용한다면 아래 두 절차를 각각 진행하세요. [v0.7.3 릴리스](https://github.com/Burntgogi/dsh-locale-ko/releases/tag/v0.7.3)

### 웹판

터미널에서 다음 명령으로 GitHub 태그를 `web` 프로필에 설치하세요.

```bash
dsh plugin --profile web add github:Burntgogi/dsh-locale-ko#v0.7.3
```

설치가 끝나면 DSH 웹 서버를 다시 시작하고 브라우저에서 페이지를 새로 고치세요.

### Windows 앱판

1. 앱 사이드바에서 **Plugins → Add plugin**(플러그인 → 플러그인 추가)을 여세요.
2. **Package name or address**(패키지 이름 또는 주소)에 `github:Burntgogi/dsh-locale-ko#v0.7.3`을 붙여 넣고 **Install**(설치)을 누르세요.
3. 설치 후 **Enable now**(지금 활성화)가 표시되면 누르세요. 앱 메뉴에서 **Quit**(종료)을 선택한 뒤 DeepSeek Harness를 다시 실행하세요.

### 언어 선택

브라우저나 OS 언어가 한국어면 바로 한국어로 표시됩니다. 영어로 나오면 **Settings → General → Language**에서 **한국어**를 고르세요. 웹판과 앱판 모두 **설정 → 일반**에서 선택한 언어와 현재 DSH 버전을 확인할 수 있습니다.

설치할 때 `missing peer @deepseek-ai/cordis` 경고가 나올 수 있습니다. cordis는 하네스에 포함된 패키지이며, 시험한 환경에서는 동작에 영향이 없었습니다.

## 번역 범위

플러그인만 설치하면 화면 문구가 번역됩니다. 공식 플러그인 이름과 앱 메뉴는 하네스 파일 안에 있어서 [표시 패치](#표시-패치)를 적용해야 바뀝니다.

| 설치 방법 | 화면 문구 4,429개 | 공식 플러그인 이름·설명 | 메뉴·트레이·종료 안내 |
| --- | --- | --- | --- |
| 플러그인만 | 한국어 | 영어 | 영어 |
| 플러그인 + 웹판 패치 | 한국어 | 한국어 | 해당 없음 |
| 플러그인 + 데스크톱 패치 | 한국어 | 한국어 | 한국어 |

사전에 없는 문구는 영어로 표시됩니다.

## 표시 패치

필요할 때만 적용하세요. 하네스 설치 파일을 직접 고치므로 하네스를 다시 설치하거나 업데이트하면 사라집니다. Node.js가 필요합니다.

### 웹판

`dsh`가 설치된 `node_modules` 경로를 넘긴 뒤 웹판을 다시 시작하세요. npm 전역 설치라면 `npm root -g`의 값입니다.

```bash
node "$HOME/.dsh/profiles/web/node_modules/dsh-locale-ko/tools/patch-web.mjs" "$(npm root -g)"
```

### 데스크톱판 (Windows 전용)

진입 파일의 해시로 공식 Windows 0.2.2-rc.5인지 확인하며, 다르면 멈춥니다. 앱을 완전히 종료한 뒤 PowerShell에서 실행하세요.

```powershell
$ErrorActionPreference = "Stop"
$res = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources"
$pack = "$env:USERPROFILE\.dsh\profiles\desktop\node_modules\dsh-locale-ko"
$official = "$res\app.official.asar"
$output = "$env:TEMP\dsh-locale-ko-$(Get-Date -Format yyyyMMddHHmmss).asar"
if (-not (Test-Path $official)) { Copy-Item "$res\app.asar" $official }
node "$pack\desktop\make-asar.mjs" $official $output
if ($LASTEXITCODE -ne 0) { throw "패치를 만들지 못했습니다." }
Copy-Item $output "$res\app.asar" -Force
```

처음 실행할 때 `app.asar`를 `app.official.asar`로 백업합니다. 이 백업은 지우지 마세요. 패치를 다시 만들 때 입력으로 씁니다. 앱을 새 버전으로 업데이트했다면 남아 있는 `app.official.asar`는 이전 버전이므로, 지운 뒤 위 명령을 다시 실행해 새 공식 파일을 백업하세요.

패치한 앱은 언어를 따로 고르지 않은 첫 실행에서 OS 언어와 관계없이 메뉴와 트레이를 한국어로 표시합니다.

되돌리려면 앱을 종료하고 `app.official.asar`를 `app.asar`로 복사하세요.

## 업데이트와 제거

### 지원 버전

DSH 0.2.2-rc.5 이상에 설치됩니다. 0.3.0-rc.2 Windows 배포본에서 새 문구와 치환 변수를 대조했습니다. 아래의 전체 대조 기록과 표시 패치 검증 범위는 0.2.2-rc.5 기준입니다.

표시 패치는 0.2.2-rc.5에서만 실행됩니다. 다른 버전에서는 오류를 내고 멈춥니다. 0.2.2-rc.1에는 [v0.7.1](https://github.com/Burntgogi/dsh-locale-ko/tree/v0.7.1)을 쓰세요.

### 업데이트

새 버전으로 올릴 때는 위 설치 방법에서 `#v0.7.3`을 사용할 릴리스 태그로 바꾸세요. [릴리스 목록](https://github.com/Burntgogi/dsh-locale-ko/releases)

### 제거

```bash
dsh plugin --profile web remove dsh-locale-ko
```

## 확인한 범위

2026년 11월 21일, 웹판과 Windows 앱판에 GitHub `v0.7.3` 태그를 설치했습니다. 두 프로필 모두 같은 커밋을 가리켰고, 재시작 후 **설정 → 일반**에 **한국어**와 **현재 버전: 0.2.2-rc.5**가 표시됐습니다. [검증한 커밋](https://github.com/Burntgogi/dsh-locale-ko/commit/d851031612cfd3c010792ed843ee1b62c800b755)

| 환경 | rc.5 표시 패치 적용 후 확인한 화면 |
| --- | --- |
| 웹판 | 플러그인 목록에서 **DeepSeek 대화 가져오기**의 이름과 설명을 확인하고 한국어 상세 안내를 열었습니다. |
| Windows 앱판 | **응용 프로그램** 메뉴에서 **업데이트 확인…**, **dsh 명령 관리…**, **종료**를 확인했습니다. 웹 검색 제공자 목록에는 **DeepSeek 서버 측 검색**이 표시됐습니다. |

공통 UI 사전 4,260개 키와 치환 변수는 웹·Windows 배포본의 원문과 각각 대조했습니다.

<details>
<summary>이전 버전 검증 기록</summary>

Windows 11, Node.js 24, 공식 npm 패키지 0.2.2-rc.1에서 태그를 지정한 Git 설치와 번들 자동 등록, 제거를 시험했습니다. 공개 후 `github:` 지정, HTTPS 주소, Release의 `.tgz` 주소로 명령줄 설치가 되는 것과 웹판·데스크톱 앱의 **플러그인 추가** 화면으로 설치되는 것도 확인했습니다. 한국어 브라우저에서 자동으로 한국어가 선택되는 것과, 패치 전후로 플러그인 화면의 이름이 영어에서 한국어로 바뀌는 것을 확인했습니다. 사전의 키와 자리표시자는 배포본 영어 원문과 대조했습니다.

데스크톱 패치는 서명이 유효한 공식 설치 파일에서 꺼낸 `app.asar`로 만들었고, 패치한 앱이 부팅되는 것까지 확인했습니다. macOS와 Linux는 시험하지 않았습니다.

0.7.2는 npm에 0.2.2-rc.2가 올라오기 전에, 서명이 유효한 Windows 0.2.2-rc.2 설치 파일에 들어 있는 웹판 CLI로 시험했습니다. 격리한 홈에서 플러그인 설치, 웹판 패치, 플러그인 화면과 웹 검색 설정 화면의 한국어 표시를 확인했고, 패치한 모듈의 문법과 재적용 시 변화가 없음을 확인했습니다. 데스크톱 패치는 같은 설치 파일의 `app.asar`로 만들고 무결성을 확인했습니다.

</details>

번역 오류는 [이슈](https://github.com/Burntgogi/dsh-locale-ko/issues)로 알려 주세요.

## 라이선스

[MITNC-1.0 라이선스](LICENSE) · Copyright (c) 2026 Burntgogi

dsh-locale-pack의 저작권 고지는 [LICENSE](LICENSE)에, DeepSeek Harness의 MIT 고지와 안내 그림에 쓴 Noto 글꼴의 OFL 고지는 [NOTICE.md](NOTICE.md)에 있습니다. DeepSeek과 DeepSeek Harness는 DeepSeek의 상표입니다.
