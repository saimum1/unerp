import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-reportview',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, CardModule, RouterModule],
  templateUrl: './reportview.html',
  styleUrl: './reportview.scss'
})
export class Reportview implements OnInit,OnChanges {

  @Input() selecteddata: any;
  data: any = {};
  private apiUrl= environment.productionApiUrl


  approvalList: { label: string; status: string }[] = [];

    constructor(
    private http: HttpClient,
  ) {}


  ngOnInit(): void {}

  ngOnChanges(): void {
    if (!this.selecteddata) return;
    this.loadRportData(this.selecteddata?.compId)
    this.prepareApprovals();
    console.log("report data",this.selecteddata)

  }



  loadRportData(complainid: any) {
     this.http.get<any>(this.apiUrl+'/api/v1/dashboard/report?compId='+complainid+'').subscribe({
      next: data => {
         console.log("report dataxxx",data[0])
            this.data = data[0];
      },
      error: err => console.error('Error loading units', err)
    });
  }

  prepareApprovals() {
    const d = this.selecteddata;
    this.approvalList = [];

    if (d.technicalOfficerAppStatus) {
      this.approvalList.push({
        label: 'Technical Officer',
        status: d.technicalOfficerAppStatus
      });
    }

    if (d.technicalManagerAppStatus) {
      this.approvalList.push({
        label: 'Technical Manager',
        status: d.technicalManagerAppStatus
      });
    }

    if (d.dgmApvStatus) {
      this.approvalList.push({
        label: 'Technical DGM',
        status: d.dgmApvStatus
      });
    }

    if (d.pmApvStatus) {
      this.approvalList.push({
        label: 'Production Manager',
        status: d.pmApvStatus
      });
    }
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