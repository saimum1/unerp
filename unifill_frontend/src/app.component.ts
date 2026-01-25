import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
import { provideRouter, withHashLocation } from '@angular/router';
@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule, Toast],
    template: `
      <p-toast></p-toast>
    <router-outlet></router-outlet>`,
    providers: [
    MessageService   // ✅ ADD THIS
   ],
})
export class AppComponent {
  
}
