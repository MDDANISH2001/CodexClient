import { Ikey } from "./shared.types";

export interface ILogin {
  email: string;
  password: string;
}

export interface IRegister {
  email: string;
  password: string;
  username: string;
  phone?: string;
}

export interface ILoginResponse {
  authToken: string;
}
