# 내 주변 3D

폰에서 열면 GPS 위치 주변 약 400m를 오픈스트리트맵 자료로 바로 3D로 만든다 (engine2, WebGPU / WebGL2).

- 지도 자료: © OpenStreetMap 기여자 (ODbL) — OpenFreeMap 벡터 타일(OpenMapTiles), 실패 시 Overpass API
- 날씨·바다: Open-Meteo
- 국내 건물(층수): 브이월드 2D 데이터 API (LT_C_SPBD), 개발키는 이 주소에서만 동작
- 국내 가게 이름·업종·도로명주소·층: 소상공인시장진흥공단 상가(상권)정보 2026.09 (공공데이터포털, 이용허락범위 제한 없음) — `sangga/` 에 0.01° 칸으로 나눠 둠, 분기마다 갱신
- 지형: Mapzen / AWS Terrain Tiles
- 재질 사진·나무·덤불·바위 모형: Poly Haven (CC0) — jacaranda_tree, tree_small_02, shrub_02, shrub_04, rock_07, fern_02 (줄여서 씀)
- 위치는 페이지 안에서만 쓰고 저장하지 않는다. 지도 서버에는 약 100m 단위로 반올림한 좌표만 보낸다.
