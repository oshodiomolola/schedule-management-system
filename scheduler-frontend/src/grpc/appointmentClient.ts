import { AppointmentServiceClient } from "./AppointmentServiceClientPb"
import { CreateAppointmentRequest } from "./appointment_pb"

const client = new AppointmentServiceClient(
  "http://localhost:8080",
  null,
  null
)

export const createAppointment = (
  title: string,
  description: string,
  startTime: string,
  endTime: string
): Promise<any> => {

  const request = new CreateAppointmentRequest()

  request.setTitle(title)
  request.setDescription(description)
  request.setStartTime(startTime)
  request.setEndTime(endTime)

  return new Promise((resolve, reject) => {

    client.createAppointment(request, {}, (err, response) => {

      if (err) {
        reject(err)
        return
      }

      resolve(response)

    })

  })
}