import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { First } from './services/first';
import { first } from 'rxjs';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('services');
  constructor(private first:First){}
 ngOnInit(){
  let data=this.first.krushna();
  console.log(data);
  
 }
}
