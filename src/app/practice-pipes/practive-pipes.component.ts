import { Component, OnInit } from '@angular/core';

interface Istudent{
  name : string,
  age : number,
  summary : string,
  createdAt : number,
  updatedAt : string | null,
  feesPaid : number,
  percentage : number
}
@Component({
  selector: 'app-practive-pipes',
  templateUrl: './practive-pipes.component.html',
  styleUrls: ['./practive-pipes.component.scss']
})
export class PractivePipesComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  

  student : Istudent = {
    name : "Syed Haseeb",
    age : 23,
    summary : "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    createdAt : Date.now(),
    updatedAt : null,
    feesPaid : 500000.384738748347,
    percentage : 0.85
  }

}
