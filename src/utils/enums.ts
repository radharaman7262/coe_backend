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

export enum DraftReasonStatus {
  Personal = '1',
  Professional = '2',
  Completed = '3',
}

export enum StatusType {
  Active = '1',
  Inactive = '0',
  Deleted = '2',
}

export enum Category {
  Other = 'Other',
  KVS = 'KVS',
}

export enum TaskStatus {
  Pending = 'Pending', //1
  InProgress = 'In Progress', //4
  ReworkRequired = 'Rework Required', //6
  Modified = 'Modified', //7
  Approved = 'Approved', //8
  Rejected = 'Rejected', //9
  Submitted = 'Submitted', //10
  Reattempt = 'Reattempt', //11
  TaskDownloaded = 'Task Downloaded', //12
}

export enum TeacherStatus {
  Pending = '0',
  Submitted = '1',
}

export enum Project {
  CBA = 'CBA',
  CBL = 'CBL',
}

export enum CBAProject {
  CRT = 'CRT',
  SRT = 'SRT',
}

export enum CBLProject {
  LP = 'LP',
  PW = 'PW',
}

export enum CommunicationType {
  OTHER = '0',
  EMAIL = '1',
  WHATSAPP = '2',
}

export enum CommunicationName {
  SIGN_UP = '0',
  PROFILE = '1', // for profile
  TASK_ALLOCATION = '2',
  FORGET_PASSWORD = '3',
  TRANSFER_TASK_SEND = '8',
  CBL_TEACHER_ALLOCATION = '4',
  CBA_TEACHER_ALLOCATION = '5',
  REVIEWER2_REWORK_FEEDBACK = '6',
  REVIEWER2_APPROVED_MODIFIED = '7',
  UPDATE_PASSWORD = '9',
  LIVE_TASK = '10',
  R1REATTEMPTED = '11',
  REJECTTASK = '12',
  REVIEWERDUEREMINDER = '13',
  NEWTASKASSIGNEDREVIEWER = '14',
  R1TASKSUBMIT = '15',
  R1ASSIGNR2REATTEMPTTASK = '16',
  TEACHERTASKSUMBIT = '17',
  TEACHERTASKSUBMITREPORTADMINALLOCATOR = '18',
  TEACHERTASKPENDINGREPORTADMINALLOCATOR = '19',
  UNASSIGNEDCONCEPTALERTADMINALLOCATOR = '20',
  ASSIGNEDTASKCOUNTADMINALLOCATOR = '21',
  TEACHERTASKSUBMITTEDCOUNTADMINALLOCATOR = '22',
  TASKDUEREMINDER = '23',
  TASKSUBMISSIONDEADLINEPASSED = '24',
}

export enum Status {
  Inactive = '0',
  Active = '1',
  Delete = '2',
  FirstTime = '3',
}

export enum ApiMethods {
  GET = 'get',
  POST = 'post',
  PUT = 'put',
  DELETE = 'delete',
}

export enum CheckAssign {
  Check = 'check',
  Assign = 'assign',
}
