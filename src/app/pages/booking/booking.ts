import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking implements OnInit {
   bookingSrv = inject(BookingService);
   carList : any[] = [];
   bookingList : any[] = [];
   bookingForm : FormGroup = new FormGroup({
  
  customerName : new FormControl(""),
  customerCity: new FormControl(""),
  mobileNo : new FormControl(""),
  email : new FormControl(""),
  bookingId: new FormControl(0),
  carId : new FormControl(""),
  bookingDate : new FormControl(""),
  totalBillAmount: new FormControl(""),
  discount : new FormControl(""),
   })
   ngOnInit(): void {
       this.getCarList();
       this.getBookings()
   }
   getCarList(){
    this.bookingSrv.getAllCars().subscribe((res : any)=>{
      this.carList = res.data;
    });
   }
   getBookings(){
    this.bookingSrv.getAllBooking().subscribe((res : any)=>{
      this.bookingList = res.data;
    });
   }
   onSave(){
    debugger
     const formValue = this.bookingForm.value;
     this.bookingSrv.saveBooking(formValue).subscribe((res:any)=>{
      if(res.result) {
      alert('Booking saved successfully');
       this.getBookings();
      } else{
        alert('Error saving booking');
      }
     });
   }
}
