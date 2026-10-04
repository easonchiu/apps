package routers

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"
	"ysgame/db"
	"ysgame/models"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

// TestFeedbackAPIWithMongoDB validates driver v2 CRUD in a unique disposable database, never the configured app database.
func TestFeedbackAPIWithMongoDB(t *testing.T) {
	uri := os.Getenv("APPS_TEST_MONGODB_URI")
	if uri == "" {
		t.Skip("set APPS_TEST_MONGODB_URI to a local test MongoDB to exercise database integration")
	}
	t.Setenv("MONGODB_URI", uri)
	t.Setenv("MONGODB_DATABASE", fmt.Sprintf("ysgame_upgrade_test_%d", time.Now().UnixNano()))
	t.Setenv("ADMIN_USERNAME", "upgrade-test")
	t.Setenv("ADMIN_PASSWORD", "test-only-password")
	t.Setenv("JWT_SECRET", "test-only-signing-secret")
	if err := db.InitMongoDB(); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := db.Database.Drop(ctx); err != nil {
			t.Errorf("could not clean up disposable test database: %v", err)
		}
		if err := db.CloseMongoDB(); err != nil {
			t.Errorf("could not close test connection: %v", err)
		}
		db.Database = nil
		db.Client = nil
	})

	g := gin.New()
	RegisterRouters(g)
	request := func(method, path, body, token string, response any) {
		t.Helper()
		req := httptest.NewRequest(method, path, strings.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		r := httptest.NewRecorder()
		g.ServeHTTP(r, req)
		if r.Code != http.StatusOK {
			t.Fatalf("%s %s returned %d: %s", method, path, r.Code, r.Body.String())
		}
		if err := json.Unmarshal(r.Body.Bytes(), response); err != nil {
			t.Fatal(err)
		}
	}
	var login struct {
		Token string `json:"token"`
	}
	request(http.MethodPost, "/wwwapi/admin/login", `{"username":"upgrade-test","password":"test-only-password"}`, "", &login)
	if login.Token == "" {
		t.Fatal("login did not return a token")
	}
	var submitted struct {
		ID string `json:"id"`
	}
	request(http.MethodPost, "/wwwapi/feedback?app=piko-games", `{"email":"player@example.com","content":"Driver upgrade regression test"}`, "", &submitted)
	if _, err := bson.ObjectIDFromHex(submitted.ID); err != nil {
		t.Fatalf("submitted feedback ID is not an ObjectID string: %v", err)
	}
	var listed struct {
		Data  []models.Feedback `json:"data"`
		Total int               `json:"total"`
	}
	request(http.MethodGet, "/wwwapi/admin/feedbacks?app=piko-games", "", login.Token, &listed)
	if listed.Total != 1 || len(listed.Data) != 1 || listed.Data[0].ID.Hex() != submitted.ID || listed.Data[0].Status != "pending" {
		t.Fatalf("created feedback was not listed correctly: %+v", listed)
	}
	var updated struct {
		Count int `json:"updated"`
	}
	request(http.MethodPut, "/wwwapi/admin/feedbacks/status", fmt.Sprintf(`{"ids":[%q],"status":"processed"}`, submitted.ID), login.Token, &updated)
	if updated.Count != 1 {
		t.Fatal("feedback status update did not affect one document")
	}
	request(http.MethodGet, "/wwwapi/admin/feedbacks?status=processed", "", login.Token, &listed)
	if listed.Total != 1 || len(listed.Data) != 1 || listed.Data[0].Status != "processed" {
		t.Fatal("updated feedback was not found by status filter")
	}
	var deleted struct {
		Count int `json:"deleted"`
	}
	request(http.MethodDelete, "/wwwapi/admin/feedbacks", fmt.Sprintf(`{"ids":[%q]}`, submitted.ID), login.Token, &deleted)
	if deleted.Count != 1 {
		t.Fatal("feedback deletion did not affect one document")
	}
	request(http.MethodGet, "/wwwapi/admin/feedbacks", "", login.Token, &listed)
	if listed.Total != 0 || listed.Data == nil || len(listed.Data) != 0 {
		t.Fatal("empty feedback list must return an empty JSON array")
	}
}
