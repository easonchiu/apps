package models

import (
	"encoding/hex"
	"encoding/json"
	"testing"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

// TestFeedbackReadsLegacyBSON protects the existing persisted document schema during the driver migration.
func TestFeedbackReadsLegacyBSON(t *testing.T) {
	const legacyDocument = "8d000000075f696400507f1f77bcf86cd79943901102656d61696c0013000000706c61796572406578616d706c652e636f6d0002636f6e74656e7400100000004c656761637920666565646261636b0002617070000b00000070696b6f2d67616d65730002737461747573000800000070656e64696e670009637265617465645f61740000a8da769b01000000"
	data, err := hex.DecodeString(legacyDocument)
	if err != nil {
		t.Fatal(err)
	}
	var feedback Feedback
	if err := bson.Unmarshal(data, &feedback); err != nil {
		t.Fatal(err)
	}
	if feedback.ID.Hex() != "507f1f77bcf86cd799439011" || feedback.Email != "player@example.com" ||
		feedback.Content != "Legacy feedback" || feedback.App != "piko-games" || feedback.Status != "pending" ||
		!feedback.CreatedAt.Equal(time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)) {
		t.Fatalf("legacy document decoded incorrectly: %+v", feedback)
	}

	encoded, err := json.Marshal(feedback)
	if err != nil {
		t.Fatal(err)
	}
	var response map[string]any
	if err := json.Unmarshal(encoded, &response); err != nil {
		t.Fatal(err)
	}
	if response["id"] != "507f1f77bcf86cd799439011" || response["created_at"] != "2026-01-01T00:00:00Z" {
		t.Fatalf("API ID or timestamp format changed: %s", encoded)
	}
}

// TestNewFeedbackLeavesObjectIDToMongoDB preserves automatic ID assignment for new submissions.
func TestNewFeedbackLeavesObjectIDToMongoDB(t *testing.T) {
	data, err := bson.Marshal(Feedback{Email: "player@example.com", Content: "New feedback"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := bson.Raw(data).LookupErr("_id"); err == nil {
		t.Fatal("zero ObjectID must be omitted so MongoDB can assign an ID")
	}
}
