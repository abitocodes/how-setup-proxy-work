# how-setup-proxy-work

`setupProxy.js`를 학습하기 위한 CORS 비교용 레포지토리입니다.

## 구성
- `api-server`: Express API 서버 (port 4000), `/api/hello` 응답
- `react-no-proxy`: 프록시 없이 직접 호출 → CORS 에러 재현
- `react-with-proxy`: `setupProxy.js` 적용 → CORS 에러 없음

## 실행 방법
1) API 서버
```
cd api-server
npm install
npm start
```

2) 프록시 적용 리액트
```
cd react-with-proxy
npm install
npm start
```

3) 프록시 미적용 리액트
```
cd react-no-proxy
npm install
npm start
```

## 동작 확인
- `react-no-proxy`: "Call API" 클릭 시 CORS 에러 발생 (콘솔에서 확인 가능)
- `react-with-proxy`: "Call API" 클릭 시 정상 JSON 응답

## 참고
- CRA는 `setupProxy.js`를 개발 서버 시작 시에만 읽습니다. 변경 후에는 재시작이 필요합니다.
- `react-with-proxy/src/setupProxy.js`는 `/api` 경로를 그대로 유지하도록 `pathFilter: '/api'`를 사용합니다.
- 리액트 앱을 동시에 실행하면 한쪽은 `3001` 포트로 올라갈 수 있습니다.
