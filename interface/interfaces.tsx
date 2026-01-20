
    export interface  item {
        id: number  ,
    name  :string ,
    type :string , 
    price : number,
    quantity : number
}
    export interface SelectedProduct{
      name : string , 
      price : number , 
      quantity :number ,
      type : string
     }

    export interface operation {
      selected : SelectedProduct[] ,
      somme : number ,
      date : string, 
      owner  : string ,
     }
     export interface Dates {
        date_Genral : {day : number , month : number , year : number  ,
            date_details :{hour : number, minutes : number , seconds : number}
        } 
     }