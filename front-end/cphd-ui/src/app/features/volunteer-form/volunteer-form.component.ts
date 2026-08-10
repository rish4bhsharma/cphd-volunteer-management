import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VolunteerService } from '../../services/volunteer.service';
import { Volunteer } from '../../models/volunteer.model';
import { response } from 'express';

@Component({
    selector : 'app-volunteer-form',
    templateUrl : './volunteer-form.component.html',
    styleUrl : './volunteer-form.component.css',
    standalone : true,
    imports : [ReactiveFormsModule]
})
export class VolunteerFormComponent{
    title = signal("volunteer registration");
    ngoName = "CPHD"
    constructor(
        private volunteerService : VolunteerService
    ){
    }

    volunteerForm = new FormGroup(
        {
            name : new FormControl('', Validators.required), // giving intial values under ''
            age : new FormControl(0)
        }
    );
    
    
    saveVolunteerInForm(){
        const volunteer : Volunteer = {
            name : this.volunteerForm.value.name! ,
            age : this.volunteerForm.value.age!
        }
        console.log("save clicked");
        console.log(this.volunteerForm.value);
        console.log(this.volunteerForm.valid);
        const nameControl = this.volunteerForm.get("name");
        console.log("name value", nameControl?.valid);
        console.log("name value", nameControl);
        const ageControl = this.volunteerForm.get("age");
        console.log("age value", ageControl?.valid);
        const name = this.volunteerForm.get('name');
        console.log({
            value: name?.value,
            valid: name?.valid,
            touched: name?.touched,
            dirty: name?.dirty,
            pristine: name?.pristine,
            errors: name?.errors
        });
        console.log("this.volunteer" , volunteer);
        // now calling the service method
        this.volunteerService.saveVoulnteer(volunteer).subscribe(
            response => {
                console.log(response);
            }
        );
        console.log("api called");
    }
}
