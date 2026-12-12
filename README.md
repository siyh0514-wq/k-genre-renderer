# K-GENRE Renderer

Local-only Remotion title-card rendering prototype. Node.js 20+, npm, compatible Chromium and system dependencies are required. This is not a complete genre-specific content engine, public rendering service, or tested production deployment.

## Run

```sh
npm install
npm test
npm start
```

Send JSON to the local server (bound to 127.0.0.1:8101):

```sh
curl -X POST http://127.0.0.1:8101/render -H 'Content-Type: application/json' -d '{"title":"K-GENRE","subtitle":"Sample","seconds":5}'
```

One render at a time, vertical 1080×1920, 30 fps, 1–30 seconds. Output MP4s are written locally to `out/` and are not uploaded. The endpoint reports success only after rendering returns and a nonempty output file exists. This is not a full media integrity check. Request validation tests are included; actual rendering has not been verified.

## 한국어

로컬 전용 영상 타이틀 카드 렌더링 서버 초기 구현입니다. API 키는 필요하지 않으나 Remotion·React·Chromium 등 설치 환경이 필요합니다. 공개 서버로 노출하지 마세요. 실제 렌더링 검증과 장르별 템플릿은 후속 개발 대상입니다.

Built with [Remotion](https://www.remotion.dev/). Review [Remotion licensing](https://www.remotion.dev/license) before use. This repository has not yet adopted its own repository-wide license.
