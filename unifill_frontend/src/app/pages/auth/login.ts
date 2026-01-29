
import {Component, inject} from '@angular/core';
import {AuthLogoWidget} from '@/pages/auth/components/authlogowidget';
import {GoogleWidget} from '@/pages/auth/components/googlewidget';
import {AppleWidget} from '@/pages/auth/components/applewidget';
import {Router, RouterModule} from '@angular/router';
import {InputTextModule} from 'primeng/inputtext';
import {CheckboxModule} from 'primeng/checkbox';
import {ButtonModule} from 'primeng/button';
import { AuthService } from './AuthGurd/auth.service';
import { FormsModule } from '@angular/forms';
import { Uniloader } from "@/elements/cloader/uniloader/uniloader";
import {  UserStore } from './AuthGurd/userinfo/user.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [RouterModule, InputTextModule, FormsModule, CheckboxModule, ButtonModule, Uniloader, ToastModule],
    providers: [MessageService],
    template: `
     <div class="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900 text-white">
       <!-- //src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" -->
       <p-toast></p-toast>
     
     
       <div class="sm:mx-auto sm:w-full sm:max-w-sm">
         <img
           src="assets/images/unifillgrouplogo.png"
           alt="Unifill Group"
           class="mx-auto h-10 w-auto"
           />
           <h2 class="mt-10 text-center text-2xl font-bold tracking-tight">
             Sign in to Unifill ERP
           </h2>
         </div>
     
         <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
     
           <form (ngSubmit)="onLogin()" class="space-y-6">
     
             <!-- Email -->
             <div>
               <label for="username" class="block text-sm font-medium text-gray-100">Email or Username</label>
               <div class="mt-2">
                 <input
                   id="username"
                   type="email"
                   name="username"
                   [(ngModel)]="username"
                   required
            class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline-1 outline-white/10
                   placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                   />
                 </div>
               </div>
     
               <!-- Password -->
               <div>
                 <div class="flex items-center justify-between">
                   <label for="password" class="block text-sm font-medium text-gray-100">Password</label>
                   <a
                     [routerLink]="['/auth/reset-password']"
     
                     class="text-sm font-semibold text-indigo-400 hover:text-indigo-300">
                     Reset password!
                   </a>
                 </div>
                 <div class="mt-2">
                   <input
                     id="password"
                     type="password"
                     name="password"
                     [(ngModel)]="password"
                     required
            class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline-1 outline-white/10
                   placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                     />
                   </div>
                 </div>
     
                 <!-- Login Button -->
                 <button
                   type="submit"
        class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold
               hover:bg-indigo-400 transition-colors"
                   >
                   Sign in
                 </button>
               </form>
             </div>
     
             @if (showloader) {
               <app-uniloader></app-uniloader>
             }
     
           </div>
     
     
     
     
     `
})
export class Login {
  showloader=false
  username = '';
  password = '';
  userStore = inject(UserStore);
  constructor(
    private auth: AuthService,
    private router: Router,
    private messageService: MessageService
    // private userService: UserService
  ) {}
onLogin() {
    this.showloader=true
    console.log("Attempting login for:", this.username);
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        console.log("API Response from login page:", res);
        
        this.showloader=false
        if (res && res.success) {
          console.log("Login successful, redirecting...");
            this.messageService.add({ severity: 'success', summary: 'Error', detail: res.message });

          //  this.userService.setUser(res.result);
           this.userStore.setUser(res.result);
         
          this.router.navigate(['/']);
        } else {
          // console.error("Login failed:", res?.message || "Invalid credentials.");
            this.messageService.add({ severity: 'error', summary: 'Error', detail: "failed to login.Please refresh and try again or call it support" });

        }
      },
      error: (err) => {
        // console.error("Login API Error in component:", err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err , life: 5000 });
            this.showloader=false
        alert("An error occurred during login. Please try again.");
      }
    });
  }

    
}
