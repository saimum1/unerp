import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast'; // <-- IMPORT THIS INSTEAD OF MessagesModule
import { ConfirmationService, MessageService } from 'primeng/api';
import { Csloader } from '@/elements/cloader/csloader/csloader';
import { RegisterUserComponent } from "../registeruser/registeruser";
import { environment } from 'src/environments/environment';
import { Tooltip } from "primeng/tooltip";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';

@Component({
  selector: 'app-userlist',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    DialogModule,
    Csloader,
    RegisterUserComponent,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule 
    ,
    Tooltip,
    IconField
],
  providers: [ConfirmationService, MessageService],
  templateUrl: './userlist.html',
  styleUrls: ['./userlist.scss']
})
export class Userlist implements OnInit {


  apiUrl = environment.productionApiUrl;
  users: any[] = [];
  selectedusers: any = null;
  showloader = false;
  showRegisterPopup: boolean = false;
  userStore = inject(UserStore);
 public user = this.userStore?.user();

  constructor(
    private http: HttpClient,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    console.log("thisuser",this.user?.userContext)
    let usertype=this.user?.user?.userType || '';
    let role=this.user?.userContext?.Role?.Id || '';
    this.showloader = true;
    this.http.get<any>(`${this.apiUrl}/api/v1/identity/user`,{
      params: {
        userType: usertype,
        role: role.toString()
      }
    })
      .subscribe({
        next: (res) => {
          console.log("dataloaded of users",res?.data)
          this.users = res?.data || [];
          this.showloader = false;
        },
        error: (err) => {
          console.error("Error fetching user list:", err);
          this.showloader = false;
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load users.' });
        }
      });
  }


  onGlobalFilter(table: any, event: Event): void {
  const input = event.target as HTMLInputElement;
  table.filterGlobal(input.value, 'contains');
}



  onAction(event: any, user: any) {
    const selectElement = event.target as HTMLSelectElement;
    const action = selectElement.value;
    selectElement.value = ''; // Reset dropdown

    if (action === 'edit') {
      this.editUser(user);
    } else if (action === 'delete') {
      this.confirmDelete(user);
    }
  }

  



  editUser(user: any) {
    console.log('Edit user', user);
    this.selectedusers = user;
    this.showRegisterPopup = true;
    this.messageService.add({ severity: 'info', summary: 'Edit', detail: `Editing ${user.fullName}` });
  }

  confirmDelete(user: any) {
    this.confirmationService.confirm({
      message: `Are you sure you want to "${user.isActive ? 'deactivate' : 'activate'}" the user "${user.fullName}"?`,
      header: `Confirm "${user.isActive ? 'Deactivation' : 'Activation'}"`,
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.deleteUser(user);
      },
      reject: () => {
        this.messageService.add({ severity: 'info', summary: 'Cancelled', detail: 'Deletion has been cancelled.' });
      }
    });
  }

  // deleteUser(user: any) {
  //   // In a real application, you would make an API call here.
  //   this.users = this.users.filter(u => u.userCode !== user.userCode);
  //   this.messageService.add({ severity: 'success', summary: 'Success', detail: `User "${user.fullName}" deleted.` });
  // }


    async deleteUser(user: any) {
      console.log("data to dekete",user)
    const deleteUrl = `${this.apiUrl}/api/v1/identity/user/${user.id}`;

    try {
      // Make the HTTP DELETE request
      await this.http.delete(deleteUrl).toPromise();
      this.messageService.add({ 
        severity: 'success', 
        summary: 'Success', 
        detail: `User "${user.fullName}" has been deleted.` 
      });

      // Reload the user list from the server to ensure the UI is in sync
      this.loadUsers();

    } catch (error) {
      // If an error occurred, log it and show an error message
      console.error('Error deleting user:', error);
      this.messageService.add({ 
        severity: 'error', 
        summary: 'Error', 
        detail: `Failed to delete user "${user.fullName}". Please try again.` 
      });
    }
  }


  openRegister() {
    this.showRegisterPopup = true;
  }

  reloadUsers() {
    this.loadUsers();
  }

  handleDialogClose() {
  console.log("Dialog was closed by user.");
  this.selectedusers = null;  // clear selection

  this.showRegisterPopup = false;
  this.loadUsers();


}

closePopup() {
  console.log("data poup closed")
    this.showRegisterPopup = false;
      this.selectedusers = null; 
    this.reloadUsers();
  }
}