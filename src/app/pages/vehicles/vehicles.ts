import { Component, inject, OnInit } from '@angular/core';
import { APIReponse, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  newCarObj : CarModel;
  http = inject(HttpClient);
  carList : CarModel[] = [];
  constructor() {
    this.newCarObj = new CarModel();
    
  }
  ngOnInit(): void {
    this.getAllCars();
  }
  getAllCars(){
    this.http.get<APIReponse>('https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars').subscribe((res:APIReponse)=>{
    this.carList = res.data ;
    })
  }
  onSaveCar(){
    debugger;
    this.http.post<APIReponse>('https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar', this.newCarObj).subscribe((res : APIReponse)=>{
       debugger;
      if(res.result){
        alert('Car added successfully');
      }else{
        alert('Failed to add car: ' + res.message);
      }
    });
  }
  onEdit(data : CarModel){
    this.newCarObj = data;
  }
}
