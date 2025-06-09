package graph

import (
	"mutation-service/graph/model"
	"strconv"
	"sync"
	"time"
)

// PostStore は投稿データを管理するストア
type PostStore struct {
	posts  map[string]*model.Post
	nextID int
	mutex  sync.RWMutex
}

// NewPostStore は新しいPostStoreを作成
func NewPostStore() *PostStore {
	return &PostStore{
		posts:  make(map[string]*model.Post),
		nextID: 1,
	}
}

// CreatePost は新しい投稿を作成
func (s *PostStore) CreatePost(input model.CreatePostInput) *model.Post {
	s.mutex.Lock()
	defer s.mutex.Unlock()

	id := strconv.Itoa(s.nextID)
	s.nextID++

	post := &model.Post{
		ID:        id,
		Title:     input.Title,
		Content:   input.Content,
		AuthorID:  input.AuthorID,
		CreatedAt: time.Now().Format(time.RFC3339),
		Published: input.Published,
	}

	s.posts[id] = post
	return post
}

// GetPost はIDで投稿を取得
func (s *PostStore) GetPost(id string) *model.Post {
	s.mutex.RLock()
	defer s.mutex.RUnlock()
	return s.posts[id]
}

// GetAllPosts は全ての投稿を取得
func (s *PostStore) GetAllPosts() []*model.Post {
	s.mutex.RLock()
	defer s.mutex.RUnlock()

	posts := make([]*model.Post, 0, len(s.posts))
	for _, post := range s.posts {
		posts = append(posts, post)
	}
	return posts
}
