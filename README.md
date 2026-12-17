# 내 주변 3D

폰에서 열면 GPS 위치 주변 약 400m를 오픈스트리트맵 자료로 바로 3D로 만든다 (engine2, WebGPU / WebGL2).

- 지도 자료: © OpenStreetMap 기여자 (ODbL) — OpenFreeMap 벡터 타일(OpenMapTiles), 실패 시 Overpass API
- 날씨·바다: Open-Meteo
- 국내 건물(층수): 브이월드 2D 데이터 API (LT_C_SPBD), 개발키는 이 주소에서만 동작
- 지형: Mapzen / AWS Terrain Tiles
- 재질 사진: Poly Haven (CC0)
- 위치는 페이지 안에서만 쓰고 저장하지 않는다. 지도 서버에는 약 100m 단위로 반올림한 좌표만 보낸다.

## 앱처럼 설치
폰 크롬에서 이 주소를 열고 메뉴(⋮) → "홈 화면에 추가" 또는 "앱 설치".
