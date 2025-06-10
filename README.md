# GraphQL Federation Sample

このプロジェクトは、GraphQL Federationを使用して3つのサブグラフを統合したFederationサーバーの実装例です。

- [ ] schema registry

## アーキテクチャ

### サービス構成

1. **Gateway** (ポート: 4000)
   - Apollo Gateway
   - すべてのサブグラフを統合

2. **User Service** (ポート: 4001)
   - TypeScript + Apollo Server
   - ユーザー情報をクエリするサービス

3. **Post Service** (ポート: 4002) 
   - TypeScript + Apollo Server
   - 投稿情報をクエリするサービス

4. **Mutation Service** (ポート: 4003)
   - Golang + gqlgen
   - 新規投稿を作成するMutationサービス

## セットアップ

### 前提条件
- Node.js (v16以上)
- Go (v1.19以上)

### インストール

各サービスの依存関係をインストール：

```bash
# Gateway
cd gateway && npm install

# User Service  
cd user-service && npm install

# Post Service
cd post-service && npm install

# Mutation Service
cd mutation-service && go mod tidy
```

### ビルド

```bash
# TypeScript サービスをビルド
cd user-service && npm run build
cd post-service && npm run build

# Go サービスをビルド
cd mutation-service && go build -o server .
```

## 実行

各サービスを個別のターミナルで起動してください：

```bash
# 1. User Service を起動
cd user-service && npm start

# 2. Post Service を起動  
cd post-service && npm start

# 3. Mutation Service を起動
cd mutation-service && ./server

# 4. Gateway を起動
cd gateway && npm start
```

または開発モード：

```bash
# User Service (開発モード)
cd user-service && npm run dev

# Post Service (開発モード)
cd post-service && npm run dev
```

## GraphQL エンドポイント

- **Gateway**: http://localhost:4000/graphql
- **User Service**: http://localhost:4001/graphql  
- **Post Service**: http://localhost:4002/graphql
- **Mutation Service**: http://localhost:4003/graphql

## サンプルクエリ

### ユーザー一覧取得
```graphql
query {
  users {
    id
    name
    email
    posts {
      id
      title
      published
    }
  }
}
```

### 投稿一覧取得
```graphql
query {
  posts {
    id
    title
    content
    author {
      name
      email
    }
    createdAt
    published
  }
}
```

### 新規投稿作成
```graphql
mutation {
  createPost(input: {
    title: "新しい投稿"
    content: "これは新しい投稿の内容です。"
    authorId: "1"
    published: true
  }) {
    id
    title
    content
    author {
      name
    }
    createdAt
    published
  }
}
```

## 技術スタック

- **Apollo Gateway**: マイクロサービス統合
- **Apollo Federation**: スキーマ結合 
- **TypeScript**: User Service, Post Service
- **Golang + gqlgen**: Mutation Service
- **Express**: HTTP サーバー (TypeScript サービス)

## フォルダ構成

```
├── gateway/           # Apollo Gateway
├── user-service/      # User クエリサービス (TypeScript)
├── post-service/      # Post クエリサービス (TypeScript)  
└── mutation-service/  # Post 作成サービス (Golang)
```
