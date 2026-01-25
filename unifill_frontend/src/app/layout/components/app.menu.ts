import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';

@Component({
    selector: '[app-menu]',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `
        <ul class="layout-menu">
            <ng-container *ngFor="let item of filteredMenu(); let i = index">
                <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
                <li *ngIf="item.separator" class="menu-separator"></li>
            </ng-container>
        </ul>
    `
})
export class AppMenu {
    private userStore = inject(UserStore);

    // Define the model as a signal to track changes
    model = signal<any[]>([
        
          {
            items: [
                {
                    label: `Sample Dashboard`,
                    icon: 'pi pi-fw pi-chart-bar',
                    permissionKey: 'sampledashboard', // Add permission key
                    routerLink: ['/samplecheck'],
                }
            ]
        },
        {
            label: '',
            icon: 'pi pi-th-large',
            // permissionKey: 'user-settings',
            items: [
                {
                    label: 'User',
                    icon: 'pi pi-fw pi-comment',
                    // permissionKey: 'user-management', // Add permission key
                    items: [
                        {
                            label: 'Create User',
                            icon: 'pi pi-fw pi-user',
                            permissionKey: 'createuser', // Add permission key
                            routerLink: ['/user/register'],
                            command: () => {
                                this.userStore.setCurrentMenu('createuser');
                            }
                        },
                        {
                            label: 'Create Role',
                            icon: 'pi pi-fw pi-shield',
                            permissionKey: 'createrole', // Add permission key
                            routerLink: ['/user/userrole']
                        },
                        {
                            label: 'Menu',
                            icon: ' pi pi-fw pi-align-justify',
                            permissionKey: 'menu',
                            routerLink: ['/user/menu']
                        },
                        {
                            label: 'Group Menu Mapping',
                            permissionKey: 'gmp',
                            icon: 'pi pi-fw pi-users',
                            routerLink: ['/user/groupmenu']
                        }
                    ]
                }
            ]
        },

        {
            label: '',
            icon: 'pi pi-cog',
            items: [
                {
                    label: 'Machine Issue',
                    icon: 'pi pi-ticket',
                    items: [
                        {
                            label: 'Machine Complain',
                            icon: 'pi pi-list',
                            permissionKey: 'machcomplistpage',
                            command: () => this.userStore.setCurrentMenu('machcomplistpage'),
                            routerLink: ['/app-machine-complain']
                        },
                        {
                            label: 'Fixed Machine',
                            icon: 'pi pi-check-circle',
                            permissionKey: 'fixedmachinelistpage',
                            command: () => this.userStore.setCurrentMenu('fixedmachinelistpage'),

                            routerLink: ['/fixedmachine']
                        },
                        // {
                        //     label: 'SP Request Status',
                        //     icon: 'pi pi-info-circle',
                        //     permissionKey: 'sprequestlistpage',
                        //     command: () => this.userStore.setCurrentMenu('sprequestlistpage'),

                        //     routerLink: ['/techofficersprequeststatus']
                        // }
                    ]
                },
                {
                    label: 'Technician',
                    icon: 'pi pi-users',
                    items: [
                        {
                            label: 'Waiting Machine',
                            icon: 'pi pi-clock',

                            permissionKey: 'waitingmachinelistpage',
                            command: () => this.userStore.setCurrentMenu('waitingmachinelistpage'),

                            routerLink: ['/waitingmachine']
                        },
                        {
                            label: 'In-Progress Machine',
                            icon: 'pi pi-spinner pi-spin',
                            permissionKey: 'inprogressmachinelistpage',
                            command: () => this.userStore.setCurrentMenu('inprogressmachinelistpage'),

                            routerLink: ['/inprogressmachine']
                        },
                        {
                            label: 'SP Request Status',
                            icon: 'pi pi-ticket',
                            permissionKey: 'techniciansprequestpage',
                            command: () => this.userStore.setCurrentMenu('techniciansprequestpage'),
                            routerLink: ['/sprequeststatus']
                        },
                        {
                            label: 'SP Receiving Status',
                            icon: 'pi pi-download',
                            permissionKey: 'sprecievepage',
                            command: () => this.userStore.setCurrentMenu('sprecievepage'),
                            routerLink: ['/spreceivingstatus']
                        }
                    ]
                },

                {
                    label: 'Approval',
                    icon: 'pi pi-users',
                    items: [
                        {
                            label: 'Tech In Charge',
                            icon: 'pi pi-briefcase',
                            permissionKey: 'techinchargepage',
                            command: () => this.userStore.setCurrentMenu('techinchargepage'),
                            routerLink: ['/techinchargeapproval']
                        },
                            {
                            label: 'Tech Officer',
                            icon: 'pi pi-briefcase',
                            permissionKey: 'sprequestlistpage',
                            command: () => this.userStore.setCurrentMenu('sprequestlistpage'),
                            routerLink: ['/techofficersprequeststatus']
                        },
                          {
                            label: 'Production Manager',
                            icon: 'pi pi-briefcase',
                            permissionKey: 'productionmanagerpage',
                            command: () => this.userStore.setCurrentMenu('productionmanagerpage'),
                            routerLink: ['/productionmanagerapproval']
                        },
                        {
                            label: 'Technical Manager',
                            icon: 'pi pi-briefcase',
                            permissionKey: 'technicalmanagerpage',
                            command: () => this.userStore.setCurrentMenu('technicalmanagerpage'),
                            routerLink: ['/techincalmanagerapproval']
                        },
                      

                        {
                            label: 'Tech DGM',
                            icon: 'pi pi-briefcase',
                            permissionKey: 'techdgmpage',
                            command: () => this.userStore.setCurrentMenu('techdgmpage'),
                            routerLink: ['/techdgmapproval']
                        },
                        
                    ]
                },

                {
                    label: 'Store Officer',
                    icon: 'pi pi-box',
                    permissionKey: 'storeofficerpage',
                    command: () => this.userStore.setCurrentMenu('storeofficerpage'),
                    routerLink: ['/storeofficer']
                },
                 {
                    label: 'Settings',
                    icon: 'pi pi-cog',
                    items: [
                        {
                            label: 'Unit',
                            icon: 'pi pi-clock',
                       
                            permissionKey: 'unitlistpage',
                            command: () => this.userStore.setCurrentMenu('unitlistpage'),

                            routerLink: ['/unitlist']
                        },
                        {
                            label: 'Zone',
                            icon: 'pi pi-spinner pi-spin',
                            permissionKey: 'zonelistpage',
                            command: () => this.userStore.setCurrentMenu('zonelistpage'),

                            routerLink: ['/zonelist']
                        },
                        {
                            label: 'Machine',
                            icon: 'pi pi-ticket',
                            permissionKey: 'machinelistpage',
                            command: () => this.userStore.setCurrentMenu('machinelistpage'),
                            routerLink: ['/machinelist']
                        }
                    ]
                },
            ]
        }
    ]);

    // Use computed to create a reactive filtered menu
    // filteredMenu = computed(() => {
    //     const ctx = this.userStore.user()?.userContext;
    //     if (!ctx) return [];

    //     const allowedKeys = ctx.Projects.flatMap((p) => p.Menus.map((m) => m.MenuPermissionKey));
    // console.log(
    //     "menu permission",ctx, allowedKeys
    // )
    //     const filterItems = (items: any[]): any[] => {
    //         return items
    //             .map((item) => {
    //                 if (item.separator) return item;

    //                 const copy = { ...item };

    //                 //  Filter children FIRST
    //                 if (copy.items) {
    //                     copy.items = filterItems(copy.items);
    //                 }

    //                 const hasPermission = !copy.permissionKey || allowedKeys.includes(copy.permissionKey);

    //                 const hasVisibleChildren = copy.items && copy.items.length > 0;

    //                 //  Keep item if:
    //                 // - user has permission
    //                 // - OR any child is visible
    //                 if (hasPermission || hasVisibleChildren) {
    //                     return copy;
    //                 }

    //                 return null;
    //             })
    //             .filter(Boolean);
    //     };

    //     //  Remove useless separators
    //     const cleaned = filterItems(this.model()).filter((item, index, arr) => {
    //         if (!item.separator) return true;
    //         return index !== 0 && index !== arr.length - 1;
    //     });

    //     console.log('filtered menu', cleaned);
    //     return cleaned;
    // });

    filteredMenu = computed(() => {
        const ctx = this.userStore.user()?.userContext;
        if (!ctx) return [];

        const allowedKeys = new Set(ctx.Projects.flatMap((p) => p.Menus.map((m) => m.MenuPermissionKey)));

        console.log('sow keys', allowedKeys);
        const filterItems = (items: any[]): any[] => {
            return items
                .map((item) => {
                    if (item.separator) return item;

                    // 1️⃣ ROOT permission check FIRST
                    if (item.permissionKey && !allowedKeys.has(item.permissionKey)) {
                        return null; // ❌ hide root + children
                    }

                    const copy = { ...item };

                    // 2️⃣ Filter children
                    if (copy.items?.length) {
                        copy.items = filterItems(copy.items);
                    }

                    // 3️⃣ If has children but none survived → hide root
                    if (copy.items && copy.items.length === 0) {
                        return null;
                    }

                    return copy;
                })
                .filter(Boolean);
        };

        // 4️⃣ Clean separators
        const cleaned = filterItems(this.model()).filter((item, i, arr) => {
            if (!item.separator) return true;
            return i !== 0 && i !== arr.length - 1;
        });

        return cleaned;
    });
}
