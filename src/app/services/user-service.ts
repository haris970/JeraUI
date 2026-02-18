import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'   // <- This makes Angular provide it globally
})

export class UserService {
    private apiUrl = 'https://localhost:44386/api/WeatherForecast/GetAllUsers';

    constructor(private http: HttpClient) { }

    getAllUsers(): Observable<any> {
        return this.http.get<any>(this.apiUrl);
    }
}