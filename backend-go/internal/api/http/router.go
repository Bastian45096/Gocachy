package http

import (
	"gocachy-backend/internal/domain/gocachy"

	"github.com/gin-gonic/gin"
)

type Deps struct {
	Auth   *AuthController
	Tokens gocachy.TokenIssuer
}

func NewRouter(d Deps) *gin.Engine {
	r := gin.Default()

	// CORS
	r.Use(func(c *gin.Context) {
		origin := c.GetHeader("Origin")

		// Permitir solo orígenes conocidos (NO usar *)
		allowed := map[string]bool{
			"http://localhost:5173": true,
			"http://localhost:3000": true,
			"http://localhost":      true,
		}

		if origin != "" && allowed[origin] {
			c.Header("Access-Control-Allow-Origin", origin)
		}
		c.Header("Access-Control-Allow-Credentials", "true")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Content-Type, Authorization")
		c.Header("Access-Control-Expose-Headers", "Set-Cookie")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// Health
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "service": "gocachy-api"})
	})

	api := r.Group("/api")
	{
		api.POST("/auth/register", d.Auth.Register)
		api.POST("/auth/login", d.Auth.Login)
		api.POST("/auth/logout", d.Auth.Logout)

		auth := api.Group("", RequireAuth(d.Tokens))
		{
			auth.GET("/profile", d.Auth.GetProfile)
			auth.PUT("/profile", d.Auth.UpdateProfile)
		}
	}

	return r
}
