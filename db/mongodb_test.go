package db

import "testing"

// TestFailedPingDoesNotPublishClient ensures an unavailable database cannot leave a partially initialized client.
func TestFailedPingDoesNotPublishClient(t *testing.T) {
	t.Setenv("MONGODB_URI", "mongodb://127.0.0.1:1/?serverSelectionTimeoutMS=10")
	t.Setenv("MONGODB_DATABASE", "upgrade_test")
	if err := InitMongoDB(); err == nil {
		t.Fatal("expected connection to an unavailable database to fail")
	}
	if Client != nil || Database != nil {
		t.Fatal("a failed connection must not publish client or database")
	}
	if err := CloseMongoDB(); err != nil {
		t.Fatalf("closing an uninitialized client should be safe: %v", err)
	}
}
