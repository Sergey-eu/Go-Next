package main

import (
	"context"
	"log"
	"net"
	"net/http"

	"github.com/gin-gonic/gin"
	pb "github.com/example/city-demo/go-city-service/proto/city"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type cityServer struct {
	pb.UnimplementedCityServiceServer
	cities []*pb.City
}

func newCityServer() *cityServer {
	return &cityServer{
		cities: []*pb.City{
			{
				Id:          "sydney",
				Name:        "Sydney",
				Description: "Beautiful harbour city in Australia",
			},
			{
				Id:          "london",
				Name:        "London",
				Description: "Historic capital of United Kingdom",
			},
		},
	}
}

func (s *cityServer) ListCities(ctx context.Context, req *pb.ListCitiesRequest) (*pb.ListCitiesResponse, error) {
	log.Printf("gRPC ListCities called")
	return &pb.ListCitiesResponse{
		Cities: s.cities,
	}, nil
}

func (s *cityServer) GetCity(ctx context.Context, req *pb.GetCityRequest) (*pb.GetCityResponse, error) {
	log.Printf("gRPC GetCity called with id: %s", req.Id)

	for _, city := range s.cities {
		if city.Id == req.Id {
			return &pb.GetCityResponse{City: city}, nil
		}
	}

	return nil, status.Errorf(codes.NotFound, "city with id %s not found", req.Id)
}

func startGRPCServer(cs *cityServer) {
	lis, err := net.Listen("tcp", ":50051")
	if err != nil {
		log.Fatalf("failed to listen: %v", err)
	}

	grpcServer := grpc.NewServer()
	pb.RegisterCityServiceServer(grpcServer, cs)

	log.Printf("gRPC server listening on :50051")
	if err := grpcServer.Serve(lis); err != nil {
		log.Fatalf("failed to serve gRPC: %v", err)
	}
}

func startHTTPServer(cs *cityServer) {
	gin.SetMode(gin.ReleaseMode)
	r := gin.Default()

	r.LoadHTMLGlob("templates/*")

	r.GET("/go/cities", func(c *gin.Context) {
		c.HTML(http.StatusOK, "cities.html", gin.H{
			"cities": cs.cities,
		})
	})

	log.Printf("HTTP server listening on :8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatalf("failed to serve HTTP: %v", err)
	}
}

func main() {
	cs := newCityServer()

	go startGRPCServer(cs)

	startHTTPServer(cs)
}
