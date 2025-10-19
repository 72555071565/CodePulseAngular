export interface User {
  id: string;
  userName: string;
  name: string;
}

export interface Result {
  token: string;
  user: User;
}

export interface ApiResponse {
  statusCode: number;
  isSuccess: boolean;
  errorMessages: string[];
  result: Result;

}
