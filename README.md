# TodoApp

Простой TODO-список на React Native (New Architecture) с сохранением задач между запусками. Интерфейс — на украинском.

<p align="center">
  <img src="docs/screenshot-empty.png" width="260" alt="Пустий список" />
  <img src="docs/screenshot-list.png" width="260" alt="Список задач" />
  <img src="docs/screenshot-validation.png" width="260" alt="Валідація порожнього поля" />
</p>

## Возможности

- Добавление задачи по кнопке «Додати» (валидация пустого текста через `Alert`, подтверждение через `ToastAndroid`)
- Удаление задачи по кнопке «Видалити»
- Список отображается через `FlatList`, для пустого состояния — заглушка «Задач поки немає»
- Задачи сохраняются в `AsyncStorage` и переживают перезапуск приложения
- Поддержка тёмной/светлой темы статус-бара (`useColorScheme`)

## Стек

- React Native 0.86.0 (New Architecture / Fabric включена, `newArchEnabled=true`)
- React 19.2.3, TypeScript
- `@react-native-async-storage/async-storage` — персистентное хранилище
- `react-native-safe-area-context` — безопасные отступы
- Jest + `react-test-renderer` — тесты

## Структура проекта

```
App.tsx                        # корневой компонент, состояние списка задач
src/
  components/
    TaskInput.tsx               # поле ввода + кнопка «Додати»
    TaskItem.tsx                # строка задачи + кнопка «Видалити»
__tests__/
  App.test.tsx                  # smoke-тест рендера
android/                        # нативный Android-проект
ios/                             # нативный iOS-проект
```

## Требования к окружению

- Node.js >= 22.11.0
- JDK 17
- Для Android: Android Studio, Android SDK Platform 36, Build-Tools 36.0.0, NDK 27.1.12297006 (версии зафиксированы в `android/build.gradle` / `android/app/build.gradle`)
- Для iOS (только macOS): Xcode, CocoaPods

Переменные окружения `ANDROID_HOME` / `ANDROID_SDK_ROOT` должны указывать на папку Android SDK, а `platform-tools` — быть в `PATH`. Проверить окружение целиком:

```sh
npx react-native doctor
```

## Установка

```sh
npm install
```

Для iOS дополнительно (только на macOS):

```sh
bundle install
bundle exec pod install
```

## Запуск

1. Запустить Metro (JS-бандлер):

   ```sh
   npm start
   ```

2. В отдельном терминале собрать и запустить приложение:

   ```sh
   npm run android
   # или
   npm run ios
   ```

## Скрипты

| Команда           | Назначение                          |
|-------------------|--------------------------------------|
| `npm start`       | запустить Metro dev server           |
| `npm run android` | собрать и установить Android-сборку  |
| `npm run ios`     | собрать и установить iOS-сборку      |
| `npm test`        | прогнать тесты Jest                  |
| `npm run lint`    | проверить код ESLint'ом              |

## Известные особенности при разработке на Windows

Если `npx react-native run-android` падает с ошибкой вида `"gradlew.bat" не является внутренней или внешней командой`, а сам `gradlew.bat` при этом реально есть в `android/` — на машине включена политика Windows `NoDefaultCurrentDirectoryInExePath`, которая отключает поиск исполняемых файлов в текущей директории. Это не баг проекта. Варианты обхода:

- Запускать сборку из `android/` напрямую с explicit-путём: `./gradlew.bat assembleDebug` (PowerShell/Git Bash), либо
- Временно снять переменную только для текущей сессии терминала перед запуском CLI:

  ```powershell
  Remove-Item Env:\NoDefaultCurrentDirectoryInExePath -ErrorAction SilentlyContinue
  ```

Системную (реестровую) настройку менять не рекомендуется — она снижает риск атак через подмену исполняемых файлов в текущей папке.
