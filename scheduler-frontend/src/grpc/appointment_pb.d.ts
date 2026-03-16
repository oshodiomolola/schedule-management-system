import * as jspb from 'google-protobuf'



export class Appointment extends jspb.Message {
  getId(): string;
  setId(value: string): Appointment;

  getTitle(): string;
  setTitle(value: string): Appointment;

  getDescription(): string;
  setDescription(value: string): Appointment;

  getStartTime(): string;
  setStartTime(value: string): Appointment;

  getEndTime(): string;
  setEndTime(value: string): Appointment;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Appointment.AsObject;
  static toObject(includeInstance: boolean, msg: Appointment): Appointment.AsObject;
  static serializeBinaryToWriter(message: Appointment, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Appointment;
  static deserializeBinaryFromReader(message: Appointment, reader: jspb.BinaryReader): Appointment;
}

export namespace Appointment {
  export type AsObject = {
    id: string;
    title: string;
    description: string;
    startTime: string;
    endTime: string;
  };
}

export class CreateAppointmentRequest extends jspb.Message {
  getTitle(): string;
  setTitle(value: string): CreateAppointmentRequest;

  getDescription(): string;
  setDescription(value: string): CreateAppointmentRequest;

  getStartTime(): string;
  setStartTime(value: string): CreateAppointmentRequest;

  getEndTime(): string;
  setEndTime(value: string): CreateAppointmentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateAppointmentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateAppointmentRequest): CreateAppointmentRequest.AsObject;
  static serializeBinaryToWriter(message: CreateAppointmentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateAppointmentRequest;
  static deserializeBinaryFromReader(message: CreateAppointmentRequest, reader: jspb.BinaryReader): CreateAppointmentRequest;
}

export namespace CreateAppointmentRequest {
  export type AsObject = {
    title: string;
    description: string;
    startTime: string;
    endTime: string;
  };
}

export class CreateAppointmentResponse extends jspb.Message {
  getAppointment(): Appointment | undefined;
  setAppointment(value?: Appointment): CreateAppointmentResponse;
  hasAppointment(): boolean;
  clearAppointment(): CreateAppointmentResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateAppointmentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateAppointmentResponse): CreateAppointmentResponse.AsObject;
  static serializeBinaryToWriter(message: CreateAppointmentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateAppointmentResponse;
  static deserializeBinaryFromReader(message: CreateAppointmentResponse, reader: jspb.BinaryReader): CreateAppointmentResponse;
}

export namespace CreateAppointmentResponse {
  export type AsObject = {
    appointment?: Appointment.AsObject;
  };
}

export class GetAppointmentsRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAppointmentsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAppointmentsRequest): GetAppointmentsRequest.AsObject;
  static serializeBinaryToWriter(message: GetAppointmentsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAppointmentsRequest;
  static deserializeBinaryFromReader(message: GetAppointmentsRequest, reader: jspb.BinaryReader): GetAppointmentsRequest;
}

export namespace GetAppointmentsRequest {
  export type AsObject = {
  };
}

export class GetAppointmentsResponse extends jspb.Message {
  getAppointmentsList(): Array<Appointment>;
  setAppointmentsList(value: Array<Appointment>): GetAppointmentsResponse;
  clearAppointmentsList(): GetAppointmentsResponse;
  addAppointments(value?: Appointment, index?: number): Appointment;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAppointmentsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAppointmentsResponse): GetAppointmentsResponse.AsObject;
  static serializeBinaryToWriter(message: GetAppointmentsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAppointmentsResponse;
  static deserializeBinaryFromReader(message: GetAppointmentsResponse, reader: jspb.BinaryReader): GetAppointmentsResponse;
}

export namespace GetAppointmentsResponse {
  export type AsObject = {
    appointmentsList: Array<Appointment.AsObject>;
  };
}

export class DeleteAppointmentRequest extends jspb.Message {
  getId(): string;
  setId(value: string): DeleteAppointmentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteAppointmentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteAppointmentRequest): DeleteAppointmentRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteAppointmentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteAppointmentRequest;
  static deserializeBinaryFromReader(message: DeleteAppointmentRequest, reader: jspb.BinaryReader): DeleteAppointmentRequest;
}

export namespace DeleteAppointmentRequest {
  export type AsObject = {
    id: string;
  };
}

export class DeleteAppointmentResponse extends jspb.Message {
  getSuccess(): boolean;
  setSuccess(value: boolean): DeleteAppointmentResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteAppointmentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteAppointmentResponse): DeleteAppointmentResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteAppointmentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteAppointmentResponse;
  static deserializeBinaryFromReader(message: DeleteAppointmentResponse, reader: jspb.BinaryReader): DeleteAppointmentResponse;
}

export namespace DeleteAppointmentResponse {
  export type AsObject = {
    success: boolean;
  };
}

export class UpdateAppointmentRequest extends jspb.Message {
  getId(): string;
  setId(value: string): UpdateAppointmentRequest;
  getTitle(): string;
  setTitle(value: string): UpdateAppointmentRequest;
  getDescription(): string;
  setDescription(value: string): UpdateAppointmentRequest;
  getStartTime(): string;
  setStartTime(value: string): UpdateAppointmentRequest;
  getEndTime(): string;
  setEndTime(value: string): UpdateAppointmentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateAppointmentRequest.AsObject;
}

export namespace UpdateAppointmentRequest {
  export type AsObject = {
    id: string;
    title: string;
    description: string;
    startTime: string;
    endTime: string;
  };
}
