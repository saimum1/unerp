import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reportview',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, CardModule, RouterModule],
  templateUrl: './reportview.html',
  styleUrl: './reportview.scss'
})
export class Reportview implements OnInit {

  @Input() data: any;



  ngOnInit(): void {
  }


  ngOnChanges(): void {
    console.log("Report data changed:", this.data);
  }



  printPDF() {
    const printContent = document.getElementById('pdf-content');
    if (!printContent) return;

    const originalContents = document.body.innerHTML;

    const style = document.createElement('style');

    document.head.appendChild(style);

    document.body.innerHTML = printContent.innerHTML;

    window.print();

    document.body.innerHTML = originalContents;
    document.head.removeChild(style);
  }

}