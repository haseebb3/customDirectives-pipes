import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TDFormComponent implements OnInit {
  @ViewChild('loginForm') loginForm !: NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    if (this.loginForm.invalid) {
    return;
  }
  this.loginForm.resetForm();
  }

}
