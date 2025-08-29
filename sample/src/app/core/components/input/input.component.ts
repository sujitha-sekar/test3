import { Component } from '@angular/core';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent {
  array: any = [];
  onKeyup(val: any) {
    this.array = [];
    for (let i = 1; i <= val; i++) {
      this.array.push(i);
    };
    console.log(this.array);
  };

  results: any[];
  searchTerm!: string;
  constructor() {
    this.results = [
      { id: "1", summary: "These are the results for the searched text", },
      { id: "2", summary: "Here are some more results you searched for", },
      { id: "2", summary: "Searching for answers, are we?", },
      { id: "2", summary: "What more could you ask for?", }
    ]
  }
  updateSearch(e: any) {
    this.searchTerm = e.target.value
  }

}
