export interface DiagnosticCenter {
  _id: string;
  name: string;
  address: string;
  contact_number: string;
  location: {
    type: string;
    coordinates: [number, number];
  };
  distance?: number;
}

export interface DiagnosticResponse {
  status: boolean;
  message: string;
  data: DiagnosticCenter[];
}
