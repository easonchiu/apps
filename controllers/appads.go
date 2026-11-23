package controllers

import (
	_ "embed"

	"github.com/gin-gonic/gin"
)

//go:embed app-ads.txt
var appAdsText string

func ReturnAppAds(c *gin.Context) {
	c.Header("Content-Type", "text/plain")
	c.Header("Cache-Control", "max-age=3600")
	c.String(200, appAdsText)
}
