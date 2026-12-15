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
- 指定月のカテゴリ別支出、日別支出、過去6か月の支出推移をダッシュボードで確認できます。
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
- Thymeleafを使ったサーバーサイドレンダリング
- Spring Securityを使った認証・認可
- Flywayを使ったDBマイグレーション

---

## 主な機能
- Web UI（Thymeleaf）による画面
  - ログイン画面: `src/main/resources/templates/login.html`
  - 新規登録画面: `src/main/resources/templates/register.html`
  - 連絡先一覧画面: `src/main/resources/templates/contacts.html`
  - 連絡先作成画面: `src/main/resources/templates/contact-form.html`
  - 連絡先編集画面: `src/main/resources/templates/contact-edit.html`
  - レイアウト: `src/main/resources/templates/layout.html`
  - これらのページを提供するコントローラ: `src/main/java/com/example/address_book/controller/PageController.java`
- 連絡先（Contact）の CRUD
  - ThymeleafのWeb画面からのCRUD
  - REST API: `GET /contacts`, `POST /contacts`, `PUT /contacts/{id}`, `DELETE /contacts/{id}`（実装: `src/main/java/com/example/address_book/controller/ContactController.java`）
  - サービス層: ページネーション対応 `findAll(User, Pageable)`、作成・更新・削除・一括削除など（`src/main/java/com/example/address_book/service/ContactService.java`）
- バリデーション: `jakarta.validation` アノテーションが `Contact` / `User` に設定されている（`src/main/java/com/example/address_book/Contact.java`, `src/main/java/com/example/address_book/User.java`）
- フロント / サーバ間のフォームエラーハンドリング: `ValidationExceptionHandler`（`src/main/java/com/example/address_book/controller/ValidationExceptionHandler.java`）
- 認証（Spring Security）
  - 設定: `src/main/java/com/example/address_book/config/SecurityConfig.java`

## 使用技術
| カテゴリ | 使用技術 |
| :--- | :--- |
| **language** | Java21 |
| **Backend** | Spring Boot |
| **Frontend**                       | React, HTML, CSS, JavaScript   
| **Authentication / Authorization** | Spring Security |
| **Infrastructure** | Docker Compose ,Maven |
| **OS Environment** | WSL2 (Ubuntu) |
| **Database** | Spring Data JPA, PostgreSQL |
| **Database Migration** | Flyway |

## Laravel＋React、Django版との比較

| 比較項目                           | Laravel＋React版              | Django版                                 | Spring Boot＋React版                     |
| :--------------------------------- | :---------------------------- | :--------------------------------------- |:---------------------------------------  |
| **Backend**                        | Laravel                       | Django                                   | Spring Boot                              |
| **Frontend**                       | React                         | Django Templates                         | React                                    |
| **画面描画**                       | Reactによるコンポーネント描画 | Django Templatesによるサーバーサイド描画 | Reactによるコンポーネント描画            |
| **画面の動的処理**                 | React Hooks                   | JavaScript / HTMX                        | React Hooks                              |
| **Authentication / Authorization** | Laravel fot                   | Django標準認証                           | Spring Security                          |
| **ORM **                           | Eloquent ORM                  | Django ORM                               | Hibernate / JPA                          |
| **Database**                       | MySQL                         | PostgreSQL                               | PostgreSQL                               |
| **Visualization**                  | Chart.js                      | Plotly                                   | Chart.js                                 |
| **Data Processing**                | Laravel側の実装               | pandas                                   | Java（Stream API）                       |
| **Excel Export**                   | PhpSpreadsheet(PhpOffice)     | openpyxl                                 | Apache POI                               |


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

## ディレクトリ構成（主要ファイル）　後で書き直す
ルートから見た主なファイル/フォルダの説明です。

- `pom.xml`
- `Dockerfile`
- `docker-compose.yml`
- `src/main/java/com/example/address_book/`
  - `AddressBookApplication.java`
  - `Contact.java`, `User.java`
  - `config/SecurityConfig.java`
  - `controller/PageController.java`, `controller/ContactController.java`, `controller/ValidationExceptionHandler.java`
  - `repository/ContactRepository.java`, `repository/UserRepository.java`
  - `service/ContactService.java`, `service/CustomUserDetailsService.java`
- `src/main/resources/`
  - `application.properties`
  - `db/migration/` (Flyway SQL)
  - `templates/` (Thymeleaf テンプレート)
---

## 処理の流れ　後で書き直す
```mermaid
graph TD
  User[ユーザー] -->|アクセス| WebUI[/login, /register, /contacts/view/.../]
  WebUI --> PageController[PageController]
  PageController --> ContactService[ContactService]
  PageController --> UserRepository[UserRepository]
  ContactService --> ContactRepository[ContactRepository]
  ContactRepository --> Database[(MySQL)]
  UserRepository --> Database
  LoginForm --> SecurityConfig[SecurityConfig]
  SecurityConfig --> CustomUserDetailsService[CustomUserDetailsService]
  CustomUserDetailsService --> UserRepository
  RESTAPI[/contacts API/] --> ContactController[ContactController]
  ContactController --> ContactService
```

---

## クラス構成図　後で書き直す
```mermaid
classDiagram
  class Contact {
    +Long id
    +User user
    +String name
    +String phone
    +String email
    +String postalCode
    +String address
  }
  class User {
    +Long id
    +String name
    +String email
    +String password
  }
  class ContactRepository {
    <<interface>>
    +findByUser(User, Pageable)
  }
  class UserRepository {
    <<interface>>
    +findByEmail(String)
  }
  class ContactService {
    +List~Contact~ findAll()
    +Page~Contact~ findAll(User, Pageable)
    +Contact create(Contact)
    +Contact update(Long, Contact, User)
    +void delete(Long, User)
    +Contact findById(Long, User)
    +void deleteAll(List~Long~, User)
  }
  class PageController {
    +contacts(...)
    +createForm(...)
    +create(...)
    +deleteSelected(...)
    +delete(...)
    +editForm(...)
    +update(...)
    +login()
    +register()
    +createUser(...)
  }
  class ContactController {
    +List~Contact~ findAll()
    +Contact create(Contact)
    +Contact update(Long, Contact)
    +void delete(Long)
  }
  class SecurityConfig {
    +authenticationProvider()
    +securityFilterChain(HttpSecurity)
  }
  class CustomUserDetailsService {
    +loadUserByUsername(String)
  }

  ContactRepository <-- ContactService
  UserRepository <-- PageController
  ContactService <-- PageController
  ContactService <-- ContactController
  User <-- CustomUserDetailsService
  CustomUserDetailsService <-- UserRepository
  SecurityConfig --> CustomUserDetailsService
```

---

## 設計・実装の特徴　後で書き直す
- MVC 構成: Controller → Service → Repository（JPA）
- エンティティにバリデーションアノテーションが付与されている
- Spring Security によるフォーム認証、`BCryptPasswordEncoder` でパスワードをハッシュ化
- Flyway による DB スキーマ管理
- ページネーションに `Pageable` / `Page` を使用

## 次のステップ（提案）
- 他フレームワークへの移植検討
