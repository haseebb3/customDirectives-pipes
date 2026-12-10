import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TDFormComponent implements OnInit {
  @ViewChild('signUp') signUp !: NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    if (this.signUp.invalid) {
    console.log(this.signUp);
    
    return;
  }
  this.signUp.resetForm();
  }

}

