export enum ActionsSuperSet {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
}

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other',
}

export enum StatusType {
  Active = '1',
  Inactive = '0',
  Deleted = '2',
}

export enum Role {
  CenterAdmin = 'Center Admin',
}

export enum CommunicationType {
  OTHER = '0',
  EMAIL = '1',
  WHATSAPP = '2',
}

export enum SessionType {
  Assessment = 1,
  Goal = 2,
}

export enum SchoolType {
  Noschool = 1,
  HomeSchool = 2,
  PlaySchool = 3,
  GovtSchool = 4,
  PVTSchool = 5,
}
