package main

import (
	"log"
	"net"
	"os"

	"scheduler/config"
	"scheduler/proto"
	"scheduler/repository"

	"github.com/joho/godotenv"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {

	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment")
	}

	// Connect to database
	db := config.ConnectDB()
	defer db.Close()

	// Setup repository
	repo := &repository.AppointmentRepository{
		DB: db,
	}

	// Create gRPC server
	grpcServer := grpc.NewServer()

	// Register service
	proto.RegisterAppointmentServiceServer(
		grpcServer,
		&services.AppointmentServer{Repo: repo},
	)

	// Enable reflection (for debugging tools)
	reflection.Register(grpcServer)

	// Get port
	port := os.Getenv("SERVER_PORT")
	if port == "" {
		port = "8080"
	}

	// Start listener
	lis, err := net.Listen("tcp", ":"+port)
	if err != nil {
		log.Fatalf("Failed to listen: %v", err)
	}

	log.Printf("🚀 gRPC server running on :%s", port)

	// Start server
	if err := grpcServer.Serve(lis); err != nil {
		log.Fatalf("Failed to serve: %v", err)
	}
}
