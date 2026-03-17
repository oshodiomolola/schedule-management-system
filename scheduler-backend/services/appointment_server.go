package srv

import (
	"context"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"scheduler/model"
	"scheduler/proto"
	"scheduler/repository"

	"github.com/google/uuid"
)

type AppointmentServer struct {
	proto.UnimplementedAppointmentServiceServer
	Repo *repository.AppointmentRepository
}

func (s *AppointmentServer) GetAppointments(ctx context.Context, req *proto.GetAppointmentsRequest) (*proto.GetAppointmentsResponse, error) {
	appointments, err := s.Repo.GetAll()
	if err != nil {
		return nil, err
	}

	var pbAppointments []*proto.Appointment
	for _, a := range appointments {
		pbAppointments = append(pbAppointments, &proto.Appointment{
			Id:          a.ID,
			Title:       a.Title,
			Description: a.Description,
			StartTime:   a.StartTime,
			EndTime:     a.EndTime,
		})
	}

	return &proto.GetAppointmentsResponse{Appointments: pbAppointments}, nil
}

func (s *AppointmentServer) CreateAppointment(ctx context.Context, req *proto.CreateAppointmentRequest) (*proto.CreateAppointmentResponse, error) {
	conflict, err := s.Repo.HasConflict(req.StartTime, req.EndTime)
	if err != nil {
		return nil, err
	}
	if conflict {
		return nil, status.Error(codes.AlreadyExists, "time slot already booked")
	}

	id := uuid.New().String()
	appointment := model.Appointment{
		ID:          id,
		Title:       req.Title,
		Description: req.Description,
		StartTime:   req.StartTime,
		EndTime:     req.EndTime,
	}

	err = s.Repo.Create(appointment)
	if err != nil {
		return nil, err
	}

	return &proto.CreateAppointmentResponse{
		Appointment: &proto.Appointment{
			Id:          appointment.ID,
			Title:       appointment.Title,
			Description: appointment.Description,
			StartTime:   appointment.StartTime,
			EndTime:     appointment.EndTime,
		},
	}, nil
}

func (s *AppointmentServer) DeleteAppointment(ctx context.Context, req *proto.DeleteAppointmentRequest) (*proto.DeleteAppointmentResponse, error) {

	err := s.Repo.Delete(req.Id)
	if err != nil {
		return nil, err
	}
	return &proto.DeleteAppointmentResponse{Success: true}, nil
}

func (s *AppointmentServer) UpdateAppointment(ctx context.Context, req *proto.UpdateAppointmentRequest) (*proto.UpdateAppointmentResponse, error) {

	a := model.Appointment{
		ID:          req.Id,
		Title:       req.Title,
		Description: req.Description,
		StartTime:   req.StartTime,
		EndTime:     req.EndTime,
	}

	err := s.Repo.Update(a)
	if err != nil {
		return nil, err
	}

	return &proto.UpdateAppointmentResponse{
		Appointment: &proto.Appointment{
			Id:          a.ID,
			Title:       a.Title,
			Description: a.Description,
			StartTime:   a.StartTime,
			EndTime:     a.EndTime,
		},
	}, nil
}
