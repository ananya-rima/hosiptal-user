
export interface DiagnosticCenter {
  _id: string;
  name: string;
  address: string;
  contact_number: string;
  location: {
    type: string;
    coordinates: [number, number]; // [lng, lat]
  };
  distance?: number; // এপিআই থেকে যদি দূরত্ব আসে
}

// ২. এপিআই রেসপন্স
export interface DiagnosticResponse {
  status: boolean;
  message: string;
  data: DiagnosticCenter[];
}