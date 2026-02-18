import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ModelUser } from "../Models/model-user";

@Injectable({
    providedIn: 'root'   // <- This makes Angular provide it globally
})

export class UserService {

    constructor(private http: HttpClient) { }

    addUser(user: ModelUser): Observable<any> {
        return this.http.post<any>('https://localhost:44386/api/WeatherForecast/CreateUser', user);
    }
    getAllUsers(): Observable<any> {
        return this.http.get<any>('https://localhost:44386/api/WeatherForecast/GetAllUsers');
    }
    deleteUser(id: number): Observable<any> {
        return this.http.delete(`https://localhost:44386/api/WeatherForecast/${id}`);
    }
    editUser(id: number): Observable<any> {
        return this.http.get(`https://localhost:44386/api/WeatherForecast/GetUserById?Id=${id}`);
    }

}