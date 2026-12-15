# 家計簿アプリ

<img alt="Static Badge" src="https://img.shields.io/badge/wsl2-w?style=plastic&logo=linux&logoColor=000000&labelColor=%23FCC624&color=%23FCC624"> <img alt="Static Badge" src="https://img.shields.io/badge/ubuntu-u?style=plastic&logo=ubuntu&logoColor=%23ffffff&labelColor=%23E95420&color=%23E95420">
<img alt="Static Badge" src="https://img.shields.io/badge/Docker-d?style=plastic&logo=docker&logoColor=%23ffffff&labelColor=%232496ED&color=%232496ED">  
 <img alt="Static Badge" src="https://img.shields.io/badge/Apache%20Maven-%20?style=plastic&logo=Apache%20Maven&logoColor=%23C71A36&color=000000">
<img alt="Static Badge" src="https://img.shields.io/badge/postgresql-%20p?style=plastic&logo=postgresql&logoColor=%23FFFFFF&labelColor=%234169E1&color=%234169E1">
<img alt="Static Badge" src="https://img.shields.io/badge/-pgadmin?style=plastic&logo=pgadmin&label=pgAdmin&labelColor=c1c1c1&color=c1c1c1">  
 <img alt="Static Badge" src="https://img.shields.io/badge/OpenJDK-j?style=plastic&logo=openjdk&logoColor=%23000000">
<img alt="Static Badge" src="https://img.shields.io/badge/Spring%20Boot-s?style=plastic&logo=springboot&logoColor=%23005F0F">
<img alt="Static Badge" src="https://img.shields.io/badge/Flyway-%20?style=plastic&logo=Flyway&logoColor=%23CC0200&labelColor=000000&color=000000">  
 <img alt="Static Badge" src="https://img.shields.io/badge/React-%20?style=plastic&logo=react&logoColor=%23000000&labelColor=%2361DAFB&color=%2361DAFB">
<img alt="Static Badge" src="https://img.shields.io/badge/TypeScript-%20?style=plastic&logo=typescript&logoColor=%233178C6&labelColor=%23ffffff&color=%23ffffff">
<img alt="Static Badge" src="https://img.shields.io/badge/Chart.js-%20?style=plastic&logo=Chartdotjs&logoColor=%23FF6384&labelColor=000000&color=000000">  
 <img alt="Static Badge" src="https://img.shields.io/badge/tailwind-%20?style=plastic&logo=tailwindcss&logoColor=ffffff&color=%2306B6D4">
<img alt="Static Badge" src="https://img.shields.io/badge/vite-v?style=plastic&logo=vite&logoColor=%23ffffff&labelColor=%23646CFF&color=%23646CFF">
<img alt="Static Badge" src="https://img.shields.io/badge/npm-n?style=plastic&logo=npm&logoColor=%23ffffff&labelColor=%23CB3837&color=%23CB3837">

## プロジェクト概要

このリポジトリは、Java と Spring Boot を使って作成したログインユーザーごとの家計簿Webアプリです。

- カレンダー上で購入日を選択し、レシートと商品明細を登録・編集・削除できます。
- 指定月のカテゴリ別支出、日別支出をダッシュボードで確認できます。
- 指定月の支出明細をExcelファイルとして出力できます。
- レシートデータはログインユーザーごとに分離されます。
- 以前実装したLaravel+React版家計簿をSpring Boot+Reactへ移植。

## 学習・検証目的

- 以前実装したLaravel+React版との構成・実装方法の比較検証
- データベースとの連携および集計処理
- フレームワークごとの開発体験や設計思想の違いの確認
- Java + Spring Bootを使ったサーバーサイド開発
- Spring Data JPAを使ったDBアクセス
- REST APIによるCRUD処理
- Spring Securityを使った認証・認可
- Flywayを使ったDBマイグレーション

---

## 主な機能

- 認証フロー
  - ユーザー登録（Django標準の`UserCreationForm`）
  - ログイン・ログアウト
  - 登録後の自動ログイン
  - 認証が必要な画面へのアクセス制限
- dashboard
  - 指定月の食費＋日用品の月次集計・月内の日別推移をグラフ出力
  - 上記内容のExcel 出力
- 月間カレンダー表示
  - 日曜始まり・月曜始まりの切り替え
  - 前月・次月・今月表示
  - 日本の祝日名表示
  - 当該ユーザーのレシート登録日の表示
- レシート管理
  - 購入日とカテゴリを指定したレシート登録
  - 店舗名、レシート合計、メモの登録
  - 商品名、数量、単価、明細小計の登録
  - レシートと商品明細の編集・削除
  - 商品明細の追加
  - 日付別・カテゴリ別のレシート一覧
  - 明細が1件以上あることのフォーム検証
  - 他ユーザーのレシートを一覧・編集・削除できないユーザー分離
- 認証（Spring Security）
  - ログイン
  - 新規登録

## 使用技術

| カテゴリ                           | 使用技術                     |
| :--------------------------------- | :--------------------------- |
| **language**                       | Java21                       |
| **Backend**                        | Spring Boot                  |
| **Frontend**                       | React, HTML, CSS, JavaScript |
| **Authentication / Authorization** | Spring Security              |
| **Infrastructure**                 | Docker Compose ,Maven        |
| **OS Environment**                 | WSL2 (Ubuntu)                |
| **Database**                       | Spring Data JPA, PostgreSQL  |
| **Database Migration**             | Flyway                       |

## Laravel＋React、Django版との比較

| 比較項目                           | Laravel＋React版              | Django版                                 | Spring Boot＋React版          |
| :--------------------------------- | :---------------------------- | :--------------------------------------- | :---------------------------- |
| **Backend**                        | Laravel                       | Django                                   | Spring Boot                   |
| **Frontend**                       | React                         | Django Templates                         | React, TypeScript             |
| **画面描画**                       | Reactによるコンポーネント描画 | Django Templatesによるサーバーサイド描画 | ReactSPA                      |
| **画面の動的処理**                 | React Hooks                   | JavaScript / HTMX                        | React Hooks                   |
| **Authentication / Authorization** | Laravel fot                   | Django標準認証                           | Spring Security               |
| **ORM **                           | Eloquent ORM                  | Django ORM                               | Hibernate / Spring Data       |
| **Database**                       | MySQL                         | PostgreSQL                               | PostgreSQL                    |
| **Visualization**                  | Chart.js                      | Plotly                                   | Chart.js                      |
| **Data Processing**                | Laravel側の実装               | pandas                                   | Java（Stream API）            |
| **Excel Export**                   | PhpSpreadsheet(PhpOffice)     | openpyxl                                 | Apache POI                    |

## セットアップ手順

### 1. SpringBootの設定

[Spring Initializr](https://start.spring.io/)
下記の選択肢で設定後、プロジェクトの圧縮フォルダを取得しプロジェクト内へコピー

```
Project: Maven
Language: Java
Spring Boot: 4.0.10
Project Metadata、Group、Artifact、Package nameは任意の内容
Packaging:Jar
Configuration: Properties
Java: 21
Dependencies:
Spring Web Web
Spring Data JPA SQL
Lombok
Validation
PostgreSQL Driver
```

## 2. backendにDockerfile作成

## 3. frontendで下記コマンドでReactプロジェクトを生成後、Dockerfile作成

```
docker run --rm \
  -v "$(pwd)/frontend:/app" \
  -w /app \
  node:22-alpine \
  sh -c "npm create vite@latest . -- --template react-ts"
```

## 4. インフラのビルドと起動

```
docker compose up -d --build
```

## 5. backend/src/main/resources/application.propertiesにpostgresqlの設定追加し、コンテナ再起動

```
docker compose restart backend
```

## 6. pom.xmlにFlyway追加

```
<!-- Flyway -->
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>

<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
</dependency>
```

### 6. application.propertiesにFlywayの設定追加

### 7. Maven依存関係を反映

```
docker compose exec backend ./mvnw dependency:resolve
```

### 8. マイグレーションファイルを作成し、Flywayのマイグレーション実施

```
docker compose exec backend ./mvnw flyway:info
```

### 9. npmのインストール

```
cd frontend
docker compose exec frontend npm install
docker compose exec frontend npm install -D tailwindcss @tailwindcss/vite
docker compose exec frontend npm install @iconify/react @iconify-icons/lucide
docker compose exec frontend npm install chart.js react-chartjs-2
docker compose exec frontend npm install xlsx-js-style
docker compose exec frontend npm install @holiday-jp/holiday_jp
docker compose exec frontend npm install react-router-dom
```

## ディレクトリ構成（主要ファイル）　

ルートから見た主なファイル/フォルダの説明です。

- `compose.yaml`
- `backend/`
  - `Dockerfile`, `mvnw`, `pom.xml`
  - `src/main/java/com/example/docker_compose_rest_spring_boot/`
    - `DockerComposeRestSpringBootApplication.java`, `HelloController.java`
    - `user/`
      - `config/`: `SecurityConfig.java`, `TestUserSeeder.java`
      - `controller/`: `UserController.java`
      - `dto/`
      - `entity/`: `User.java`, `CustomUserDetails.java`
      - `repository/`
      - `service/`: `UserService.java`, `CustomUserDetailsService.java`
    - `categories/`: `controller/`, `entity/`, `repository/`, `service/`
    - `receipt/`: `controller/`, `dto/`, `entity/`, `repository/`, `service/`
  - `src/main/resources/`
    - `application.properties`
    - `db/migration/`: Flyway SQL（V1〜V6）
  - `src/test/`: Javaテスト、テスト用`application.properties`
- `frontend/`
  - `Dockerfile`, `package.json`, `vite.config.ts`
  - `src/`
    - `app/`: `App.tsx`, `AppLayout.tsx`
    - `components/`
    - `features/`: `auth/`, `calendar/`, `dashboard/`, `receipts/`, `api-test/`
    - `services/`: API呼び出し
    - `utils/`: Excel出力等
    - `styles/`, `types/`, `App.tsx`, `main.tsx`
- `data/postgres/`: PostgreSQLデータ保存先

---

## 処理の流れ　

```mermaid
graph TD
  Browser[ブラウザー / React SPA] -->|ログイン情報| AuthContext[AuthContext]
  AuthContext -->|POST /api/users/register または Basic認証| ViteProxy[Vite /api proxy]
  Browser -->|レシート・カテゴリ要求| ViteProxy
  ViteProxy -->|HTTP| Security[Spring Security]
  Security --> UserController[UserController]
  Security --> ReceiptController[ReceiptController]
  Security --> CategoryController[CategoryController]
  UserController --> UserService[UserService]
  ReceiptController --> ReceiptService[ReceiptService]
  CategoryController --> CategoryService[CategoryService]
  ReceiptService --> ReceiptRepository[ReceiptRepository]
  ReceiptService --> ReceiptItemRepository[ReceiptItemRepository]
  UserService --> UserRepository[UserRepository]
  CategoryService --> CategoryRepository[CategoryRepository]
  ReceiptRepository --> PostgreSQL[(PostgreSQL)]
  ReceiptItemRepository --> PostgreSQL
  UserRepository --> PostgreSQL
  CategoryRepository --> PostgreSQL
  Browser -->|取得済みデータの月次集計・Excel生成| ClientLogic[Frontend処理]
```

---

## クラス構成図　

```mermaid
classDiagram
  class UserController {
    +getCurrentUser(CustomUserDetails) UserResponse
    +register(UserRequest) UserResponse
  }
  class UserService {
    +createUser(UserRequest) UserResponse
  }
  class CustomUserDetailsService {
    +loadUserByUsername(String) UserDetails
  }
  class UserRepository {
    <<interface>>
  }
  class User {
    +Long id
    +String email
    +String password
    +String displayName
  }
  class SecurityConfig {
    +securityFilterChain(HttpSecurity) SecurityFilterChain
    +passwordEncoder() PasswordEncoder
  }
  class CategoryController {
    +getCategories() List~Category~
  }
  class CategoryService {
    +getCategories() List~Category~
  }
  class CategoryRepository {
    <<interface>>
  }
  class Category {
    +Long id
    +String name
  }
  class ReceiptController {
    +createReceipt(CustomUserDetails, ReceiptRequest) Receipt
    +getAllReceipts(CustomUserDetails) List~ReceiptResponse~
    +getReceiptById(Long, CustomUserDetails) ReceiptResponse
    +updateReceipt(Long, CustomUserDetails, ReceiptRequest) ReceiptResponse
    +deleteReceipt(Long, CustomUserDetails) void
  }
  class ReceiptService {
    +createReceipt(Long, ReceiptRequest) Receipt
    +getAllReceipts(Long) List~ReceiptResponse~
    +getReceiptById(Long, Long) ReceiptResponse
    +updateReceipt(Long, Long, ReceiptRequest) ReceiptResponse
    +deleteReceipt(Long, Long) void
  }
  class ReceiptRepository {
    <<interface>>
  }
  class ReceiptItemRepository {
    <<interface>>
  }
  class Receipt {
    +Long id
    +Long userId
    +Long categoryId
    +LocalDate purchaseDate
    +String storeName
    +Integer totalAmount
    +String memo
  }
  class ReceiptItem {
    +Long id
    +Long receiptId
    +String itemName
    +Integer quantity
    +Integer unitPrice
  }
  class ReceiptRequest
  class ReceiptResponse
  class ReceiptItemRequest
  class ReceiptItemResponse

  SecurityConfig --> CustomUserDetailsService : 認証設定
  UserController --> UserService
  UserController --> CustomUserDetails
  UserService --> UserRepository
  CustomUserDetailsService --> UserRepository
  UserRepository --> User
  CategoryController --> CategoryService
  CategoryService --> CategoryRepository
  CategoryRepository --> Category
  ReceiptController --> ReceiptService
  ReceiptController --> CustomUserDetails
  ReceiptService --> ReceiptRepository
  ReceiptService --> ReceiptItemRepository
  ReceiptService ..> ReceiptRequest
  ReceiptService ..> ReceiptResponse
  ReceiptService ..> ReceiptItemRequest
  ReceiptService ..> ReceiptItemResponse
  ReceiptRepository --> Receipt
  ReceiptItemRepository --> ReceiptItem
```

---

## 設計・実装の特徴　

- BackendはController、Service、Repository、JPA Entity/DTOを機能別パッケージに配置しています。レシート作成・更新・削除のService処理には`@Transactional`があります。
- レシート操作は認証ユーザーIDをControllerからServiceへ渡します。個別取得・更新・削除ではレシートIDとユーザーIDを条件に対象を検索します。
- DBスキーマの更新はFlywayの`backend/src/main/resources/db/migration/`にSQLとして配置されています。`application.properties`はFlywayを有効化し、HibernateのDDLモードを`validate`にしています。
- Frontendは機能別に`features/`を分割し、API呼び出しを`services/`、画面ルートを`app/App.tsx`に置いています。
- 認証ヘッダーはFrontendの`sessionStorage`に保存されます（`features/auth/context/AuthContext.tsx`）。BackendではCSRFが無効化されています（`user/config/SecurityConfig.java`）。これは現行コードの記述であり、本番向けの安全性を評価・保証するものではありません。
- ダッシュボードで確認できる集計期間は選択した1か月です。

## 次のステップ（提案）

- 過去6か月の支出推移追加検討
