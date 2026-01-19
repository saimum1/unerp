import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { HttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { environment } from 'src/environments/environment';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';
import { Password } from 'primeng/password';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    AvatarModule,
    ToastModule
  ],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  userStore = inject(UserStore);
  private http = inject(HttpClient);
  private messageService = inject(MessageService);

  user: any = null;
  roleName: string = '';
  permissionGroup: string = '';
  userType: string = '';
  unitName: string = '';
  zoneName: string = '';
  apiUrl = environment.productionApiUrl;

  isEditMode: boolean = false;
  showLoader: boolean = false;
  
  unitOptions: any[] = [];
  zoneOptions: any[] = [];
  roles: any[] = [];

  editableData = {
    fullName: '',
    email: '',
    userCode: '',
    photoUrl: '',
    unitId: null as number | null,
    zoneId: null as number | null,
    roleId: null as number | null
  };

  ngOnInit() {
    const userData = this.userStore.user();
    console.log("Profile user info:", userData !== null ? userData : null);

    if (userData) {
      this.user = userData.user;
      this.roleName = userData.userContext?.Role?.RoleName || 'N/A';
      this.permissionGroup = userData.userContext?.PermissionGroup?.GroupName || 'N/A';
      this.userType = userData.user.userType || 'N/A';
      // this.unitName = userData.userContext?.UnitName || 'N/A';
      // this.zoneName = userData.userContext?.ZoneName || 'N/A';
      
      this.loadRoles();
      this.loadUnits();
      this.initializeEditableData();
    }
  }

  initializeEditableData() {
    this.editableData = {
      fullName: this.user?.fullName || '',
      email: this.user?.email || '',
      userCode: this.user?.userCode || '',
      photoUrl: this.user?.photoUrl || '',
      unitId: this.user?.unitId || null,
      zoneId: this.user?.zoneId || null,
      roleId: this.user?.roleId || null
    };

    // Load zones if unit is already selected
    if (this.editableData.unitId) {
      this.loadZones(this.editableData.unitId);
    }
  }

  loadUnits() {
    this.http.get(`${this.apiUrl}/api/v1/unit/active`).subscribe({
      next: (res: any) => {
        this.unitOptions = res.map((u: any) => ({ label: u.unitName, value: u.unitId }));
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load units' });
      }
    });
  }

  loadZones(unitId: number) {
    if (!unitId) {
      this.zoneOptions = [];
      this.editableData.zoneId = null;
      return;
    }

    this.http.get(`${this.apiUrl}/api/v1/zone/by-unit/${unitId}`).subscribe({
      next: (res: any) => {
        this.zoneOptions = res.map((z: any) => ({ label: z.zoneName, value: z.zoneId }));
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load zones' });
      }
    });
  }

  loadRoles() {
    this.http.get<any>(`${this.apiUrl}/api/v1/roles`).subscribe({
      next: (res) => {
        this.roles = res?.data || [];
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load roles' });
      }
    });
  }

  onUnitChange(unitId: number) {
    this.loadZones(unitId);
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      this.initializeEditableData();
    }
  }

  saveProfile() {
    if (!this.editableData.fullName || !this.editableData.email || !this.editableData.userCode) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation',
        detail: 'Please fill all required fields'
      });
      return;
    }

    this.showLoader = true;
    const payload = {
      id: this.user.id,
      fullName: this.editableData.fullName,
      Password: this.user.passwordHash,
      email: this.editableData.email,
      userCode: this.editableData.userCode,
      photoUrl: this.editableData.photoUrl,
      unitid: this.editableData.unitId,
      zoneid: this.editableData.zoneId,
      roleid: this.editableData.roleId,
      permissionGroupId: this.user.permissionGroupId,
      userType: this.user.userType
    };

    console.log("payload profile",payload,this.user)

    this.http.put(`${this.apiUrl}/api/v1/identity/user`, payload).subscribe({
      next: (res: any) => {
        this.showLoader = false;
        if (res.success) {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Profile updated successfully' });
          
          // Update local user data
          this.user.fullName = this.editableData.fullName;
          this.user.email = this.editableData.email;
          this.user.userCode = this.editableData.userCode;
          this.user.photoUrl = this.editableData.photoUrl;
          this.user.unitId = this.editableData.unitId;
          this.user.zoneId = this.editableData.zoneId;
          this.user.roleId = this.editableData.roleId;

          // Update display names
          const selectedUnit = this.unitOptions.find(u => u.value === this.editableData.unitId);
          const selectedZone = this.zoneOptions.find(z => z.value === this.editableData.zoneId);
          const selectedRole = this.roles.find(r => r.id === this.editableData.roleId);

          this.unitName = selectedUnit?.label || 'N/A';
          this.zoneName = selectedZone?.label || 'N/A';
          this.roleName = selectedRole?.roleName || 'N/A';

          this.isEditMode = false;
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: res.message || 'Update failed' });
        }
      },
      error: () => {
        this.showLoader = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Update failed' });
      }
    });
  }

  getInitials(name: string): string {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  getProfileImage(): string {
    return this.user?.photoUrl || this.editableData.photoUrl || '';
  }
}