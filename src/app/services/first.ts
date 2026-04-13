import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class First {
 constructor(){
  console.log('call');
  
 }
 krushna(){
  return [
    {id:1,name:'krushna'},
    {id:2,name:'deore'},
    {id:3,name:'apurva'},
  ]
 }
}
