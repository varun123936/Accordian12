import { Component } from '@angular/core';

@Component({
  selector: 'app-accordian',
  templateUrl: './accordian.component.html',
  styleUrls: ['./accordian.component.css']
})
export class AccordianComponent {
 
items = [
    {
      title: 'JavaScript Basics',
      content: 'Learn variables, functions, and loops in JavaScript.'
    },
    {
      title: 'React.js Overview',
      content: 'Understand components, props, and state in React.'
    },
    {
      title: 'Node.js',
      content: 'Explore backend development with Node.js and Express.'
    },

    {
      title: 'Full-Stack Development',
      content: 'Combine frontend and backend skills to build full apps.'
    }
  ];


  isOpen:any = null;

  toggle(index:any): void {
    this.isOpen = this.isOpen === index ? null : index;
  }

}
