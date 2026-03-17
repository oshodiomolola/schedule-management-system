package main

import (
	"log"
	"net"
	"os"

	"scheduler/config"
	"scheduler/proto"
	"scheduler/repository"
	srv "scheduler/services"

	"github.com/joho/godotenv"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment")
	}

	db := config.ConnectDB()
	defer db.Close()

	repo := &repository.AppointmentRepository{
		DB: db,
	}

	grpcServer := grpc.NewServer()

	proto.RegisterAppointmentServiceServer(
		grpcServer,
		&srv.AppointmentServer{Repo: repo},
	)

	reflection.Register(grpcServer)

	port := os.Getenv("SERVER_PORT")
	if port == "" {
		port = "8080"
	}

	lis, err := net.Listen("tcp", ":"+port)
	if err != nil {
		log.Fatalf("Failed to listen: %v", err)
	}

	log.Printf("gRPC server running on :%s", port)

	if err := grpcServer.Serve(lis); err != nil {
		log.Fatalf("Failed to serve: %v", err)
	}
}
