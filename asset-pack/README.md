# Neo Chongqing 2089 — Image-to-3D Asset Pack

이 폴더에는 Image-to-3D(Meshy / Tripo3D / Hunyuan3D) 및 Mixamo 자동 리깅용으로 제작된 스튜디오 무배경 에셋 이미지가 정리되어 있습니다.

## 1차 생성 완료 에셋 (6종)
- `01_protagonist_apose.jpg` → 슬롯명: `protagonist`
- `02_police_officer_apose.jpg` → 슬롯명: `police_char`
- `03_kowloon_gang_apose.jpg` → 슬롯명: `gang`
- `04_citizen_male_apose.jpg` → 슬롯명: `citizen_m`
- `05_citizen_female_apose.jpg` → 슬롯명: `citizen_f`
- `06_chongqing_taxi.jpg` → 슬롯명: `taxi`

## 원클릭 게임 적용 방법 (`.glb` 변환 후)
변환된 `.glb` 파일을 아래 명령 한 줄로 아이폰 최적화(512px WebP, Draco 미사용) 및 자동 등록할 수 있습니다:

```bash
./scripts/import-glb.sh protagonist ./my_protagonist.glb
./scripts/import-glb.sh taxi ./my_taxi.glb
npm run build
```

`public/assets/custom-manifest.json`에 자동 등록되며, 게임 부팅 시 기존 기본 모델 대신 새 실사 GLB로 즉시 교체됩니다.
