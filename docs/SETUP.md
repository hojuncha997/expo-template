# Expo Template 초기 세팅 가이드

## 프로젝트 생성

```bash
npx create-expo-app expo-template --template blank-typescript
cd expo-template
```

## 필수 패키지 설치

```bash
npx expo install expo-router react-native-safe-area-context react-native-screens react-native-web react-dom @react-native-async-storage/async-storage zustand expo-haptics dayjs
```

## 설정 파일

### package.json

`main` 필드를 `expo-router/entry`로 변경:

```json
{
  "main": "expo-router/entry"
}
```

### app.json

```json
{
  "expo": {
    "scheme": "expo-template",
    "userInterfaceStyle": "automatic",
    "web": {
      "bundler": "metro",
      "output": "static"
    },
    "plugins": ["expo-router"]
  }
}
```

### tsconfig.json

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx"]
}
```

## 폴더 구조

```
expo-template/
├── app/                    # 라우팅 (expo-router)
│   ├── _layout.tsx         # 루트 레이아웃 + 사이드바
│   ├── index.tsx           # 홈 화면
│   └── settings.tsx        # 설정 화면
├── constants/
│   └── theme.ts            # 테마 색상 정의
├── hooks/
│   ├── index.ts
│   ├── useTheme.ts         # 테마 훅
│   └── useHaptic.ts        # 햅틱 피드백 훅
├── stores/
│   ├── index.ts
│   └── useSettingsStore.ts # Zustand 상태 관리
└── assets/                 # 이미지, 폰트 등
```

## 테마 시스템

### constants/theme.ts

라이트/다크 모드 색상 정의:

```ts
export const colors = {
  light: {
    background: '#ffffff',
    card: '#f3f4f6',
    text: '#111827',
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    primary: '#3b82f6',
    primaryLight: '#dbeafe',
  },
  dark: {
    background: '#111827',
    card: '#1f2937',
    text: '#ffffff',
    textSecondary: '#9ca3af',
    border: '#374151',
    primary: '#3b82f6',
    primaryLight: '#1e3a8a',
  },
};
```

### 사용법

```tsx
import { useTheme } from '@/hooks';

function MyComponent() {
  const { isDark, theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.background }}>
      <Text style={{ color: theme.text }}>Hello</Text>
    </View>
  );
}
```

## 상태 관리 (Zustand)

### 기본 사용

```ts
import { create } from 'zustand';

export const useSettingsStore = create((set) => ({
  colorScheme: 'system',
  setColorScheme: (scheme) => set({ colorScheme: scheme }),
}));
```

### Persist (영구 저장)

**주의**: `@react-native-async-storage/async-storage`는 웹에서 `import.meta` 에러 발생

- 네이티브만 타겟: AsyncStorage + persist 사용 가능
- 웹만 타겟: localStorage 사용 (zustand 기본값)
- 웹+네이티브: persist 없이 사용하거나 빌드 분리

## 실행

```bash
# 개발 서버
npx expo start

# 웹
npx expo start --web

# 안드로이드
npx expo start --android

# iOS
npx expo start --ios

# 캐시 클리어
npx expo start --clear
```

## 주의사항

1. **NativeWind**: 웹에서 `import.meta` 에러 발생 → StyleSheet 사용 권장
2. **AsyncStorage**: 웹 번들에 포함되면 에러 → 플랫폼별 분리 필요
3. **햅틱**: 웹에서 미작동 (네이티브 전용)
4. **FontAwesome**: 웹에서 로드 안 될 수 있음 → 유니코드 이모지 대체
