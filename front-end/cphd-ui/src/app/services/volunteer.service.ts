import { Inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Volunteer } from "../models/volunteer.model";

@Injectable({
    providedIn:'root'
})
export class VolunteerService{
    constructor(
        private httpClient : HttpClient
    ){}

   // save method goes here 
   saveVoulnteer(volunteer : Volunteer){
        console.log("inside api");
        return this.httpClient.put(
            "https://jsonplaceholder.typicode.com/posts/1",
            volunteer
        )
   }
}