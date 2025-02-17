import axios, { AxiosInstance, AxiosResponse } from "axios";
import UnauthorizedHandler from "../utils/unauthorizedHandler";

class BaseApiService {
  protected axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
}

  async post<T>(url: string, data: any): Promise<AxiosResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.post(
        url,
        data
      );
      this.handleAuthorizationHeader(response);
      return response;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async put<T>(url: string, data: any): Promise<AxiosResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.put(
        url,
        data
      );
      this.handleAuthorizationHeader(response);
      return response;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async get<T>(url: string, params?: any): Promise<AxiosResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.get(url, {
        params,
      });
      this.handleAuthorizationHeader(response);
      return response;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async delete<T>(url: string, data?: any): Promise<AxiosResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.delete(url, {
        data,
      });
      this.handleAuthorizationHeader(response);
      return response;
    } catch (error) {
      return this.handleError(error);
    }
  }

  protected handleAuthorizationHeader(response: AxiosResponse<any>): void {
    const authorizationHeader = response.headers["authorization"];
    if (authorizationHeader) {
      const storedToken = localStorage.getItem("accessPermission");
      if (storedToken !== authorizationHeader) {
        localStorage.setItem("accessPermission", authorizationHeader);
        // Now, AccessContext will automatICallListsy pick up this change
      }
    }
  }

  protected handleError<T>(error: any): T {
    if (axios.isAxiosError(error)) {
      if (error.code === "ERR_NETWORK") {
        console.log("Network error");
      }
      if (error.response?.status === 401) {
        UnauthorizedHandler.triggerUnauthorized();
      }
  
      const message =
        error.response?.data?.message || "An unknown error occurred";
      const status = error.response?.status || 400; // Use status from response or default to 400
      const data = error.response?.data ;
  
      // Throw an instance of the CustomError with both message and status
      throw new CustomError(message, status, data);
    } else {
      // For non-Axios errors, you can throw a general custom error
      throw new CustomError("An unknown error occurred", 500); // Default to status 500 for unknown errors
    }
  }
  
}

class CustomError extends Error {
  status: number;
  data?:any
  constructor(message: string, status: number, data?:any) {
    super(message); // Call the parent class constructor
    this.status = status;
    this.data = data;
    Object.setPrototypeOf(this, new.target.prototype); // Restore prototype chain for instanceof checks
  }
}


export default BaseApiService;
