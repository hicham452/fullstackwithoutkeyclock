import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from 'rxjs'

//const API_URL = 'http://localhost:3000/api/v1';
const API_URL = '/api/v1';

@Injectable({providedIn :"root"})
export class CommandService {


    constructor(private http: HttpClient){}

    getAllClient(){

        return this.http.get(`${API_URL}/client`)

      }


      getAllCommand(){

        return this.http.get(`${API_URL}/command`)

      }



}