import {Component, computed, ElementRef, inject, model, OnInit, signal, ViewChild} from '@angular/core';
import {Route, Router, RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';
import {StyleClassModule} from 'primeng/styleclass';
import {LayoutService} from '@/layout/service/layout.service';
import {AppBreadcrumb} from './app.breadcrumb';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import {IconFieldModule} from 'primeng/iconfield';
import {InputIconModule} from 'primeng/inputicon';
import {RippleModule} from 'primeng/ripple';
import {BadgeModule} from 'primeng/badge';
import {OverlayBadgeModule} from 'primeng/overlaybadge';
import {AvatarModule} from 'primeng/avatar';
import {FormsModule} from "@angular/forms";
import { AuthService } from '@/pages/auth/AuthGurd/auth.service';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';
import { buildFileUrl } from '@/module/usermanagement/profile/imagebuilder';
import { Dialog } from "primeng/dialog";
import { ProfileComponent } from "@/module/usermanagement/profile/profile";

interface NotificationsBars {
    id: string;
    label: string;
    badge?: string | any;
}

@Component({
    selector: '[app-topbar]',
    standalone: true,
    imports: [RouterModule, CommonModule, FormsModule, StyleClassModule, AppBreadcrumb, InputTextModule, ButtonModule, IconFieldModule, InputIconModule, RippleModule, BadgeModule, OverlayBadgeModule, AvatarModule, Dialog, ProfileComponent],
    template: `
        <div class="layout-topbar">
            <div class="topbar-left">
                <a tabindex="0" #menubutton type="button" class="menu-button" (click)="onMenuButtonClick()" >
                    <i class="pi pi-chevron-left"></i>
                </a>
                <img class="horizontal-logo" src="/layout/images/logo-white.svg" alt="logo"/>
                <span class="topbar-separator"></span>
                <div app-breadcrumb></div>
                <a routerLink="/">
                    <img class="mobile-logo" src="/layout/images/logo-{{ isDarkTheme() ? 'white' : 'dark' }}.svg"
                         alt="logo"/>
                </a>
            </div>

            <div class="topbar-right">
                <ul class="topbar-menu">

                    <span class="font-medium text-surface-950 dark:text-surface-0">{{ name }}</span>
                   
                    <li class="profile-item static sm:relative">
                       <a class="right-sidebar-button relative " pStyleClass="@next" enterFromClass="hidden"
                           enterActiveClass="animate-scalein" leaveActiveClass="animate-fadeout" leaveToClass="hidden"
                           [hideOnOutsideClick]="true" >
                            
                           
                           <p-avatar styleClass="w-10! h-10! " >
                                <img style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; " [src]="this.imageUrl" alt="Profile" />
                            </p-avatar>
                        </a> 

                        <div
                            class="list-none p-2 m-0 rounded-2xl border border-surface overflow-hidden absolute bg-surface-0 dark:bg-surface-900 hidden origin-top w-52 mt-2 right-0 z-999 top-auto shadow-[0px_56px_16px_0px_rgba(0,0,0,0.00),0px_36px_14px_0px_rgba(0,0,0,0.01),0px_20px_12px_0px_rgba(0,0,0,0.02),0px_9px_9px_0px_rgba(0,0,0,0.03),0px_2px_5px_0px_rgba(0,0,0,0.04)]"
                        >
                            <ul class="flex flex-col gap-1">
                                <li >
                                    <a     (click)="showProfilePage = true" class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                        <i class="pi pi-user"></i>
                                     <span>Profile</span>
                               
                                    </a> 
                                </li>  
                                <li>
                                    <a (click)="onConfigButtonClick()" class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                        <i class="pi pi-cog"></i>
                                        <span>Settings</span>
                                    </a>
                                </li>
                             
                                <li>
                                    <a class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                        <i class="pi pi-power-off"></i>
                                        <span (click)="onLogout()">Log out</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <p-dialog header="Update Rejected Repair" [(visible)]="showProfilePage" [modal]="true" [style]="{width: '95vw'}" [closable]="true">
            <app-profile  ></app-profile>
        </p-dialog>
        `
}) 



export class AppTopbar implements OnInit {

    userStore = inject(UserStore);
    public name =this.userStore?.user()?.user.fullName
    public userData = this.userStore.user();
    imageUrl = buildFileUrl(this.userData?.user?.photoUrl || '');
    layoutService = inject(LayoutService);
    showProfilePage: boolean = false;

    ngOnInit() {
        console.log("topbar user info",this.userStore.user() !== null ? this.userStore.user() : null);
    }

    isDarkTheme = computed(() => this.layoutService.isDarkTheme());

    @ViewChild('menubutton') menuButton!: ElementRef;




    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    showRightMenu() {
        this.layoutService.toggleRightMenu();
    }

    onConfigButtonClick() {
        this.layoutService.showConfigSidebar();
    }

    hidemenu() {
        this.layoutService.hideConfigSidebar();
    }
    toggleSearchBar() {
        this.layoutService.layoutState.update((value) => ({...value, searchBarActive: !value.searchBarActive}));
    }


      constructor(
        private auth: AuthService,
        private router: Router,
    ) { 
           
            // console.log("user indo",this.userStore.user() !== null ? this.userStore.user() : null);
            console.log("name",this.name) 
    }


    onLogout() {
        this.auth.logout();
        this.router.navigate(['/auth/login']);
    }
}
