import { AppointmentServiceClient } from "../grpc/AppointmentServiceClientPb"
import {
  CreateAppointmentRequest,
  GetAppointmentsRequest,
  DeleteAppointmentRequest,
  UpdateAppointmentRequest
} from "../grpc/appointment_pb"

import type { Appointment } from "../types/appointment"

const client = new AppointmentServiceClient(
  "http://localhost:8080",
  null,
  null
)

export const getAppointments = (): Promise<Appointment[]> => {

  const request = new GetAppointmentsRequest()

  return new Promise((resolve, reject) => {

    client.getAppointments(request, {}, (err, res) => {

      if (err) {
        reject(err)
        return
      }

      const appointments = res.getAppointmentsList().map((a: any) => ({
        id: a.getId(),
        title: a.getTitle(),
        description: a.getDescription(),
        startTime: a.getStartTime(),
        endTime: a.getEndTime()
      }))

      resolve(appointments)

    })

  })

}

type CreateAppointmentInput = {
    title: string
    description: string
    startTime: string
    endTime: string
  }
  
  export const createAppointment = ({title, description, startTime, endTime}: CreateAppointmentInput) => {
    const request = new CreateAppointmentRequest()
    request.setTitle(title)
    request.setDescription(description)
    request.setStartTime(startTime)
    request.setEndTime(endTime)
  
    return new Promise((resolve, reject) => {
      client.createAppointment(request, {}, (err, res) => {
        if (err) reject(err)
        else resolve(res)
      })
    })
  }

export const deleteAppointment = (id: string) => {

  const request = new DeleteAppointmentRequest()
  request.setId(id)

  return new Promise((resolve, reject) => {

    client.deleteAppointment(request, {}, (err, res) => {

      if (err) reject(err)
      else resolve(res)

    })

  })

}

type UpdateAppointmentInput = {
  title: string
  description: string
  startTime: string
  endTime: string
}

export const updateAppointment = (
  id: string, 
  title: string, 
  description: string, 
  startTime: string, 
  endTime: string
) => {
  const request = new UpdateAppointmentRequest();

  request.setId(id);
  request.setTitle(title);
  request.setDescription(description);
  request.setStartTime(startTime);
  request.setEndTime(endTime);

  return new Promise((resolve, reject) => {
    client.updateAppointment(request, {}, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    });
  });
};
