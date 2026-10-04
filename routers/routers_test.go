package routers

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"ysgame/ui"

	"github.com/gin-gonic/gin"
)

// TestPublicRoutesServeEmbeddedApplication covers deep links after the frontend and Gin upgrades.
func TestPublicRoutesServeEmbeddedApplication(t *testing.T) {
	g := gin.New()
	RegisterRouters(g)
	for _, path := range []string{"/", "/games/sudoku-crown", "/privacy", "/terms", "/contact", "/feedback?app=piko-games", "/admin", "/admin/feedbacks"} {
		t.Run(path, func(t *testing.T) {
			r := httptest.NewRecorder()
			g.ServeHTTP(r, httptest.NewRequest(http.MethodGet, path, nil))
			if r.Code != http.StatusOK || !strings.Contains(r.Body.String(), `id="root"`) ||
				!strings.HasPrefix(r.Header().Get("Content-Type"), "text/html") {
				t.Fatalf("deep link did not serve SPA: status %d, type %s", r.Code, r.Header().Get("Content-Type"))
			}
		})
	}

	dir, err := ui.GetDistFS().Open("assets")
	if err != nil {
		t.Fatal(err)
	}
	defer dir.Close()
	assets, err := dir.Readdir(-1)
	if err != nil {
		t.Fatal(err)
	}
	for _, asset := range assets {
		if !strings.HasSuffix(asset.Name(), ".js") && !strings.HasSuffix(asset.Name(), ".css") {
			continue
		}
		r := httptest.NewRecorder()
		g.ServeHTTP(r, httptest.NewRequest(http.MethodGet, "/assets/"+asset.Name(), nil))
		if r.Code != http.StatusOK || int64(r.Body.Len()) != asset.Size() {
			t.Fatalf("built asset %s was not served intact", asset.Name())
		}
	}
}

// TestLegalPagesInSitemap keeps both policies discoverable on the canonical domain.
func TestLegalPagesInSitemap(t *testing.T) {
	g := gin.New()
	RegisterRouters(g)
	r := httptest.NewRecorder()
	g.ServeHTTP(r, httptest.NewRequest(http.MethodGet, "/sitemap.xml", nil))
	if r.Code != http.StatusOK || !strings.HasPrefix(r.Header().Get("Content-Type"), "application/xml") {
		t.Fatalf("unexpected sitemap response: %d %s", r.Code, r.Header().Get("Content-Type"))
	}
	for _, path := range []string{"/privacy", "/terms"} {
		if !strings.Contains(r.Body.String(), "<loc>https://www.yaoshang.tech"+path+"</loc>") {
			t.Fatalf("sitemap is missing legal page %s", path)
		}
	}
	if strings.Contains(r.Body.String(), "yaoshangtech.com") {
		t.Fatal("sitemap still uses the old domain")
	}
}

// TestAPIValidationAndAuthorization protects existing feedback endpoints without contacting a real database.
func TestAPIValidationAndAuthorization(t *testing.T) {
	g := gin.New()
	RegisterRouters(g)
	cases := []struct {
		method string
		path   string
		body   string
		status int
	}{
		{http.MethodPost, "/wwwapi/feedback", `{"email":"invalid","content":"test"}`, http.StatusBadRequest},
		{http.MethodPost, "/wwwapi/admin/login", `{}`, http.StatusBadRequest},
		{http.MethodGet, "/wwwapi/admin/feedbacks", "", http.StatusUnauthorized},
		{http.MethodDelete, "/wwwapi/admin/feedbacks", `{"ids":[]}`, http.StatusUnauthorized},
		{http.MethodPut, "/wwwapi/admin/feedbacks/status", `{"ids":[],"status":"processed"}`, http.StatusUnauthorized},
	}
	for _, test := range cases {
		t.Run(test.method+test.path, func(t *testing.T) {
			req := httptest.NewRequest(test.method, test.path, strings.NewReader(test.body))
			req.Header.Set("Content-Type", "application/json")
			r := httptest.NewRecorder()
			g.ServeHTTP(r, req)
			if r.Code != test.status {
				t.Fatalf("got status %d, want %d: %s", r.Code, test.status, r.Body.String())
			}
		})
	}
}
