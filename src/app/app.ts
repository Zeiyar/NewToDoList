import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Todo List Angular');
  protected readonly message = signal("Bonjour Angular" );
  protected readonly count = signal(0);

  protected readonly listedetaches = signal<string[]>(["écrire une application Angular", "apprendre TypeScript", "faire les courses"]);
  protected readonly listedone = signal<string[]>([]);
  
  addTache = (tache: string) =>{
    const value = tache.trim();
    if(!value){
      return;
    }
    this.listedetaches.update(t => [...t, value]);
  }

  deleteTache = (tache: string) =>{
    this.listedetaches.update(t => t.filter(item => item !== tache));
    this.listedone.update(t => t.filter(item => item !== tache));
  }
  taskdone(tache: string){
    this.increment();
    this.listedetaches.update(t => t.filter(item => item !== tache));
    this.listedone.update(t => [...t, tache]);
  }
  taskcomeback(tache: string){
    this.decrement();
    this.listedone.update(t => t.filter(item => item !== tache));
    this.listedetaches.update(t => [...t, tache]);
  }

  decrement(){
    this.count.update(c=>c=c-1);
  }
  increment(){
    this.count.update(c=>c=c+1);
    if(this.count()===5){
    this.message.set("5 Tâches Faites bravo !!!")
    }
    if(this.count()===10){
      this.message.set("10 Tâches vous êtes puissant")
    }
  }
}
