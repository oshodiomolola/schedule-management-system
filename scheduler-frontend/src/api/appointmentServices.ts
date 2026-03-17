import { GrpcWebFetchTransport } from "@protobuf-ts/grpcweb-transport";
import { AppointmentServiceClient } from "../grpc/appointment.client";
import {
  CreateAppointmentRequest,
  DeleteAppointmentRequest,
  GetAppointmentsRequest,
  UpdateAppointmentRequest,
} from "../grpc/appointment";
import type { Appointment } from "../types/appointment";

const transport = new GrpcWebFetchTransport({
  baseUrl: "http://localhost:8081",
});

const client = new AppointmentServiceClient(transport);

export const getAppointments = async (): Promise<Appointment[]> => {
  const { response } = await client.getAppointments(
    GetAppointmentsRequest.create({})
  );

  return response.appointments.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    startTime: a.startTime,
    endTime: a.endTime,
  }));
};

export const createAppointment = async (data: {
  title: string;
  description: string;
  startTime: string;
  endTime: string;
}) => {
  const { response } = await client.createAppointment(
    CreateAppointmentRequest.create({
      title: data.title,
      description: data.description,
      startTime: data.startTime,
      endTime: data.endTime,
    })
  );

  return response;
};

export const deleteAppointment = async (id: string) => {
  const { response } = await client.deleteAppointment(
    DeleteAppointmentRequest.create({ id })
  );

  return response;
};

export const updateAppointment = async (
  id: string,
  title: string,
  description: string,
  startTime: string,
  endTime: string
) => {
  const { response } = await client.updateAppointment(
    UpdateAppointmentRequest.create({
      id,
      title,
      description,
      startTime,
      endTime,
    })
  );

  return response;
};