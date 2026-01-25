


// user.store.ts
import { signal, Injectable, computed } from '@angular/core';

export interface GlobalUserInfo {
  user: {
    userId: number;
    photoUrl?: string;
    signatureUrl?: string;
    id?: number;
    userCode: string;
    userName: string;
    userType: string;
    active: boolean;
    permissions?: string;
    fullName?: string; 
    email?: string;
    token: string;
    guid?: string
    zoneId?: number;
    unitId?: number;
  };
  token: string;
  userContext?: {
    Role: { Id: number; RoleName: string };
    PermissionGroup: { Id: number; GroupName: string };
    Projects: Array<{
      ProjectName: string;
      Menus: Array<{ MenuPermissionKey: string; FunctionPermissionKeys: string }>;
    }>;
  };
}

@Injectable({ providedIn: 'root' })
export class UserStore {
  user = signal<GlobalUserInfo | null>(null);

  private currentMenuKey = signal<string | null>(null);
  private currentFunctionKeys = signal<string[]>([]); // 🔥 All function keys
  private allFunctionKeys = signal<string[]>([]);     // 🔥 Global flat permissions

  // Computed helpers
  userName = computed(() => this.user()?.user.userName || '');
  userId = computed(() => this.user()?.user.userId || null);
  allowedMenuKeys = computed(() => {
    const ctx = this.user()?.userContext;
    if (!ctx) return [];
    return ctx.Projects.flatMap(p => p.Menus.map(m => m.MenuPermissionKey));
  });

  constructor() {
    // Load user from localStorage
    const stored = localStorage.getItem('auth_token');
    if (stored) {
      const userData: GlobalUserInfo = JSON.parse(stored);
      this.user.set(userData);
      this.setGlobalFunctionKeys(userData); // populate permissions
    }


    const storedFuntionKeys = localStorage.getItem('function_permissions');
    console.log("fucnitnkeys",storedFuntionKeys)
    if (storedFuntionKeys) {
      this.currentFunctionKeys.set(JSON.parse(storedFuntionKeys));
    }

    // Restore current menu
    const menuKey = localStorage.getItem('current_menu');
    if (menuKey) {
      this.currentMenuKey.set(menuKey);
    }
  }

  // Set user and compute all permissions
  setUser(data: GlobalUserInfo) {
    this.user.set(data);
    localStorage.setItem('auth_token', JSON.stringify(data));
    this.setGlobalFunctionKeys(data);
  }

  clearUser() {
    this.user.set(null);
    this.clearMenuContext();
    this.allFunctionKeys.set([]);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_menu');
    localStorage.removeItem('function_permissions');
  }

  /** =============================
   * MENU CONTEXT
   * ============================= */
  setCurrentMenu(menuPermissionKey: string) {
    console.log("currentmenu",menuPermissionKey)
    this.currentMenuKey.set(menuPermissionKey);
    localStorage.setItem('current_menu', menuPermissionKey);

    const ctx = this.user()?.userContext;
    if (!ctx) {
      this.currentFunctionKeys.set([]);
      return;
    }

    const menu = ctx.Projects.flatMap(p => p.Menus)
      .find(m => m.MenuPermissionKey === menuPermissionKey);

    if (!menu?.FunctionPermissionKeys) {
      this.currentFunctionKeys.set([]);
      return;
    }

  const keys = menu.FunctionPermissionKeys
    .split(/[;,]/)      // Split on commas or semicolons
    .map(k => k.trim()) // Remove extra spaces
    .filter(Boolean); 

      console.log("fucntionskeys",keys)
    this.currentFunctionKeys.set(keys);
  }

  clearMenuContext() {
    this.currentMenuKey.set(null);
    this.currentFunctionKeys.set([]);
  }

  /** =============================
   * FUNCTION PERMISSIONS
   * ============================= */
  // private setGlobalFunctionKeys(userData: GlobalUserInfo) {
  //   const ctx = userData.userContext;
  //   if (!ctx) {
  //     this.allFunctionKeys.set([]);
  //     localStorage.removeItem('function_permissions');
  //     return;
  //   }
  //   console.log("userinfoxx",ctx)
  //   const allKeys: string[] = [];
  //   ctx.Projects.forEach(p =>
  //     p.Menus.forEach(m => {
  //       if (m.FunctionPermissionKeys) {
  //         const keys = m.FunctionPermissionKeys
  //           .split(/[,|]/)
  //           .map(k => k.trim())
  //           .filter(Boolean);
  //         allKeys.push(...keys);
  //       }
  //     })
  //   );

  //   this.allFunctionKeys.set(allKeys);
  //   localStorage.setItem('function_permissions', JSON.stringify(allKeys));
  // }

  private setGlobalFunctionKeys(userData: GlobalUserInfo) {
  const ctx = userData.userContext;
  if (!ctx) {
    this.allFunctionKeys.set([]);
    localStorage.removeItem('function_permissions');
    return;
  }

  console.log("userinfoxx", ctx);

  const allKeys: string[] = [];

  ctx.Projects.forEach(project =>
    project.Menus.forEach(menu => {
      if (menu.FunctionPermissionKeys) {
        // Split by comma or semicolon
        const keys = menu.FunctionPermissionKeys
          .split(/[;,]/)   // <--- Split on both commas and semicolons
          .map(k => k.trim())  // Remove extra spaces
          .filter(Boolean);    // Remove empty strings

        allKeys.push(...keys);
      }
    })
  );

  this.allFunctionKeys.set(allKeys);
  localStorage.setItem('function_permissions', JSON.stringify(allKeys));
}


  getFunctionPermissions(): string[] {
    return this.allFunctionKeys();
  }

  // hasFunctionPermission(key: string): boolean {
  //   return this.allFunctionKeys().includes(key);
  // }

//   hasFunctionPermission(key: string | string[]): boolean {
//   const keysArray = Array.isArray(key) ? key : [key];
//   const allKeys = this.allFunctionKeys(); // get current keys

//   // Return true if any key exists in allFunctionKeys
//   return keysArray.some(k => allKeys.includes(k));  
// }

  hasFunctionPermission(key: string | string[]): boolean {
    const keysArray = Array.isArray(key) ? key : [key];
    const pageKeys = this.currentFunctionKeys();

    return keysArray.some(k => pageKeys.includes(k));
  }

}
