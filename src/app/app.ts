import { Component, signal } from '@angular/core';

import { DataService } from './data';

@Component({
  selector: 'app-root',

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('async-await');

  constructor(private dataService: DataService) {
    this.loadData();
  }

  async loadData() {
    const data = await this.dataService.getData();
    console.log(data);
  }
}

// constructor() {
//   this.displayData();
// }

//ИЗНАЧАЛЬНЫЙ ВИД

//   displayData() {
//     this.fetchData()
//       .then((data) => {
//         console.log(data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }
//

//ПОСЛЕ ПРИМЕНЕНИЯ ASYNC/AWAIT

// async displayData() {
//   try {
//     const response = await this.fetchData();
//     console.log(response);
//   } catch (e) {
//     console.log(e);
//   }
// }
