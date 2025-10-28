export class CarModel {
  carId: number;
  brand: string;
  model: string;
  year: number;
  color: string;
  dailyRate: number;
  carImage: string;
  regNo: string;

  constructor(){
    this.brand = '';
    this.carId = 0;
    this.model = '';
    this.year = 0;
    this.color = '';
    this.dailyRate = 0;
    this.carImage = '';
    this.regNo = '';
  }
}
export interface APIReponse{
  message : string;
  data : any;
 result : boolean;
}