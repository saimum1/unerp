// import {Routes} from '@angular/router';
// import {AppLayout} from '@/layout/components/app.layout';
// import {LandingLayout} from '@/layout/components/app.landinglayout';
// import {AuthLayout} from '@/layout/components/app.authlayout';
// import {Notfound} from '@/pages/notfound/notfound';

// export const appRoutes: Routes = [
//     {
//         path: '',
//         component: AppLayout,
//         children: [
//             {
//                 path: '',
//                 loadComponent: () => import('@/pages/dashboards/marketing/marketingdashboard').then((c) => c.MarketingDashboard),
//                 data: {breadcrumb: 'Marketing Dashboard'}
//             },
//             {
//                 path: 'dashboard-ecommerce',
//                 loadComponent: () => import('@/pages/dashboards/ecommerce/ecommercedashboard').then((c) => c.EcommerceDashboard),
//                 data: {breadcrumb: 'E-Commerce Dashboard'}
//             },
//             {
//                 path: 'dashboard-banking',
//                 loadComponent: () => import('@/pages/dashboards/banking/bankingdashboard').then((c) => c.BankingDashboard),
//                 data: {breadcrumb: 'Banking Dashboard'}
//             },
//               {
//                 path: 'aKLProdSystems',
//                 loadComponent: () => import('@/module/knitt-prod-efficiency/knitt-prod-efficiency').then((c) => c.KnittProdEfficiency),
//                 data: {breadcrumb: `Knitting's Production Efficiency`}
//             }, 
//              {
//                 path: 'login',
//                 loadComponent: () => import('@/pages/auth/login').then((c) => c.Login),
//                 data: {breadcrumb: `Knitting's Production Efficiency`}
//             },
//             {
//                 path: 'uikit',
//                 data: {breadcrumb: 'UI Kit'},
//                 loadChildren: () => import('@/pages/uikit/uikit.routes')
//             },
//             {
//                 path: 'documentation',
//                 data: {breadcrumb: 'Documentation'},
//                 loadComponent: () => import('@/pages/documentation/documentation').then((c) => c.Documentation)
//             },
//             {
//                 path: 'pages',
//                 loadChildren: () => import('@/pages/pages.routes'),
//                 data: {breadcrumb: 'Pages'}
//             },
//             {
//                 path: 'apps',
//                 loadChildren: () => import('@/apps/apps.routes'),
//                 data: {breadcrumb: 'Apps'}
//             },

//             {
//                 path: 'blocks',
//                 data: {breadcrumb: 'Free Blocks'},
//                 loadChildren: () => import('@/pages/blocks/blocks.routes')
//             },
//             {
//                 path: 'ecommerce',
//                 loadChildren: () => import('@/pages/ecommerce/ecommerce.routes'),
//                 data: {breadcrumb: 'E-Commerce'}
//             },
//             {
//                 path: 'profile',
//                 loadChildren: () => import('@/pages/usermanagement/usermanagement.routes')
//             }
//         ]
//     },
//     {
//         path: 'landing',
//         component: LandingLayout,
//         children: [
//             {
//                 path: '',
//                 loadComponent: () => import('@/pages/landing').then((c) => c.Landing)
//             },
//             {
//                 path: 'about',
//                 loadComponent: () => import('@/pages/landing/about').then((c) => c.About)
//             },
//             {
//                 path: 'pricing',
//                 loadComponent: () => import('@/pages/landing/pricing').then((c) => c.Pricing)
//             },
//             {
//                 path: 'contact',
//                 loadComponent: () => import('@/pages/landing/contact').then((c) => c.Contact)
//             },
//             {
//                 path: 'login',
//                 loadComponent: () => import('@/pages/auth/login').then((c) => c.Login)
//             },
//             {
//                 path: 'register',
//                 loadComponent: () => import('@/pages/auth/register').then((c) => c.Register)
//             },
//             {
//                 path: 'verification',
//                 loadComponent: () => import('@/pages/auth/verification').then((c) => c.Verification)
//             },
//             {
//                 path: 'forgot-password',
//                 loadComponent: () => import('@/pages/auth/forgotpassword').then((c) => c.ForgotPassword)
//             },
//             {
//                 path: 'new-password',
//                 loadComponent: () => import('@/pages/auth/newpassword').then((c) => c.NewPassword)
//             },
//             {
//                 path: 'lock-screen',
//                 loadComponent: () => import('@/pages/auth/lockscreen').then((c) => c.LockScreen)
//             },
//             {
//                 path: 'oops',
//                 loadComponent: () => import('@/pages/oops/oops').then((c) => c.Oops)
//             },
//             {
//                 path: 'access',
//                 loadComponent: () => import('@/pages/auth/access').then((c) => c.Access)
//             },
//             {
//                 path: 'error',
//                 redirectTo: '/notfound'
//             }
//         ]
//     },
//     {path: 'notfound', component: Notfound},
//     {
//         path: 'auth',
//         component: AuthLayout,
//         children: []
//     },
//     {path: '**', redirectTo: '/notfound'}
// ];





import { Routes } from '@angular/router';
import { AppLayout } from '@/layout/components/app.layout';
import { LandingLayout } from '@/layout/components/app.landinglayout';
import { AuthLayout } from '@/layout/components/app.authlayout';
import { Notfound } from '@/pages/notfound/notfound';
import { AuthGuard } from '@/pages/auth/AuthGurd/auth.guard';
import { NoAuthGuard } from '@/pages/auth/AuthGurd/no-auth.guard';

export const appRoutes: Routes = [

    // =============================
    // 🔐 MAIN APP (Protected)
    // =============================
       {
                path: 'dasboard',
                loadComponent: () => import('@/module/MachineMaintenance/Settings/dashboard/dashboard').then(c => c.Dashboard),
                data: { breadcrumb: 'Dashboard' }
            },
          
    {
        path: '',
        component: AppLayout,
        canActivate: [AuthGuard],    
        canActivateChild: [AuthGuard],  // << PROTECT ALL DASHBOARD ROUTES
        children: [
               {
                path: 'samplecheck',
                loadComponent: () => import('@/module/samplecheck/sample-home/sample-home').then(c => c.SampleHome),
                data: { breadcrumb: 'Sample Check' }
            },
            {
                path: '',
                loadComponent: () => import('@/module/MachineMaintenance/Settings/dashboard/dashboard').then(c => c.Dashboard),
                data: { breadcrumb: 'Dashboard' }
            },
            {
                path: 'dashboard-ecommerce',
                loadComponent: () => import('@/pages/dashboards/ecommerce/ecommercedashboard').then(c => c.EcommerceDashboard),
                data: { breadcrumb: 'E-Commerce Dashboard' }
            },
            {
                path: 'dashboard-banking',
                loadComponent: () => import('@/pages/dashboards/banking/bankingdashboard').then(c => c.BankingDashboard),
                data: { breadcrumb: 'Banking Dashboard' }
            },
            {
                path: 'dashboard-banking',
                loadComponent: () => import('@/pages/dashboards/banking/bankingdashboard').then(c => c.BankingDashboard),
                data: { breadcrumb: 'Banking Dashboard' }
            },
        

           {
                path: 'profile',
                loadComponent: () => import('@/module/usermanagement/profile/profile').then(c => c.ProfileComponent),
                data: { breadcrumb: 'Profile' }
            },

            {
              
                path: 'user/register',
                loadComponent: () => import('@/module/usermanagement/userlist/userlist').then(c => c.Userlist),
                data: { breadcrumb: `User list` ,permissionkey:'as12' }
            },
               {
                path: 'user/userrole',
                loadComponent: () => import('@/module/usermanagement/userrolelist/userrolelist').then(c => c.Userrolelist),
                data: { breadcrumb: `User role` ,permissionkey:'a1s12' }
            },
                {
                path: 'user/menu',
                loadComponent: () => import('@/module/usermanagement/menulist/menulist').then(c => c.Menulist),
                data: { breadcrumb: `Menu` ,permissionkey:'a1s12'}
            },
            {
                path: 'user/groupmenu',
                loadComponent: () => import('@/module/usermanagement/createpermission/createpermission').then(c => c.CreatePermissionComponent),
                data: { breadcrumb: `Group Menu Permission` ,permissionkey:'a1s12'}
            },
            
            





               {
                path: 'app-machine-complain',
                loadComponent: () => import('@/module/MachineMaintenance/machine-complain/machine-complain').then((c) => c.MachineComplain),
                data: {breadcrumb: `Machine Complain`}
            },
             {
                path: 'techinchargeapproval',
                loadComponent: () => import('@/module/MachineMaintenance/techinchargeapp/techinchargeapp').then((c) => c.Techinchargeapp),
                data: {breadcrumb: `Tech In Charge Approval`}
            },


            {
                path: 'techincalmanagerapproval',
                loadComponent: () => import('@/module/MachineMaintenance/technicalmanager/technicalmanager').then((c) => c.Technicalmanager),
                data: {breadcrumb: `Technical Manager Approval`}
            },


 {
                path: 'spreceivingstatus',
                loadComponent: () => import('@/module/MachineMaintenance/sp-receiving-status/sp-receiving-status').then((c) => c.SpReceivingStatus),
                data: {breadcrumb: `SP Receiving status`}
            },

            {
                path: 'productionmanagerapproval',
                loadComponent: () => import('@/module/MachineMaintenance/productionmanager/productionmanager').then((c) => c.Productionmanager),
                data: {breadcrumb: `Production Manager Approval`}
            },

             {
                path: 'techofficersprequeststatus',
                loadComponent: () => import('@/module/MachineMaintenance/techofficer/techofficer').then((c) => c.Techofficer),
                data: {breadcrumb: `Tech Officer Approval`}
            },

              {
                path: 'techdgmapproval',
                loadComponent: () => import('@/module/MachineMaintenance/techdgm/techdgm').then((c) => c.Techdgm),
                data: {breadcrumb: `Tech DGM Approval`}
            },

               {
                path: 'storeofficer',
                loadComponent: () => import('@/module/MachineMaintenance/storeofficer/storeofficer').then((c) => c.Storeofficer),
                data: {breadcrumb: `Store Officer`}
            },
            
            {
                path: 'fixedmachine',
                loadComponent: () => import('@/module/MachineMaintenance/fixed-machine/fixed-machine').then((c) => c.FixedMachine),
                data: {breadcrumb: `Fixed Machine`}
            },
            {
                path: 'sprequeststatus',
                loadComponent: () => import('@/module/MachineMaintenance/sp-request-status/sp-request-status').then((c) => c.SpRequestStatusComponent),
                data: {breadcrumb: `SP Request Status`}
            },
            {
                path: 'waitingmachine',
                loadComponent: () => import('@/module/MachineMaintenance/waiting-machine/waiting-machine').then((c) => c.WaitingMachine),
                data: {breadcrumb: `Waiting Machine`}
            },
            {
                path: 'inprogressmachine',
                loadComponent: () => import('@/module/MachineMaintenance/inprogress-machine/inprogress-machine').then((c) => c.InProgressMachine),
                data: {breadcrumb: `In-progress Machine`}
            },



               {
                path: 'unitlist',
                loadComponent: () => import('@/module/MachineMaintenance/Settings/unit-register/unit-register').then((c) => c.UnitRegister),
                data: {breadcrumb: `Unit list`}
            },


                    {
                path: 'zonelist',
                loadComponent: () => import('@/module/MachineMaintenance/Settings/zone-register/zone-register').then((c) => c.ZoneRegister),
                data: {breadcrumb: `Zone list`}
            },

                {
                path: 'machinelist',
                loadComponent: () => import('@/module/MachineMaintenance/Settings/machine-register/machine-register').then((c) => c.MachineRegister),
                data: {breadcrumb: `Machine list`}
            },



            

            { path: 'uikit', loadChildren: () => import('@/pages/uikit/uikit.routes') },
            { path: 'documentation', loadComponent: () => import('@/pages/documentation/documentation').then(c => c.Documentation) },
            { path: 'pages', loadChildren: () => import('@/pages/pages.routes') },
            { path: 'apps', loadChildren: () => import('@/apps/apps.routes') },
            { path: 'blocks', loadChildren: () => import('@/pages/blocks/blocks.routes') },
            { path: 'ecommerce', loadChildren: () => import('@/pages/ecommerce/ecommerce.routes') },
            { path: 'profile', loadChildren: () => import('@/pages/usermanagement/usermanagement.routes') }
        ]
    },

    // =============================
    // 🌍 PUBLIC LANDING PAGES (No Guard)
    // =============================
    {
        path: 'landing',
        component: LandingLayout,
        children: [
            { path: '', loadComponent: () => import('@/pages/landing').then(c => c.Landing) },
            { path: 'about', loadComponent: () => import('@/pages/landing/about').then(c => c.About) },
            { path: 'pricing', loadComponent: () => import('@/pages/landing/pricing').then(c => c.Pricing) },
            { path: 'contact', loadComponent: () => import('@/pages/landing/contact').then(c => c.Contact) },
            { path: 'oops', loadComponent: () => import('@/pages/oops/oops').then(c => c.Oops) },
            { path: 'access', loadComponent: () => import('@/pages/auth/access').then(c => c.Access) },
            { path: 'register', loadComponent: () => import('@/module/usermanagement/registeruser/registeruser').then(c => c.RegisterUserComponent) },
 
        ]
    },


    //  {
    //     path: 'user',
    //     component: LandingLayout,
    //     canActivate: [NoAuthGuard],   

    //     children: [
    //         { path: '', loadComponent: () => import('@/pages/landing').then(c => c.Landing) },
    //         { path: 'about', loadComponent: () => import('@/pages/landing/about').then(c => c.About) },
    //         { path: 'pricing', loadComponent: () => import('@/pages/landing/pricing').then(c => c.Pricing) },
    //         { path: 'contact', loadComponent: () => import('@/pages/landing/contact').then(c => c.Contact) },
    //         { path: 'oops', loadComponent: () => import('@/pages/oops/oops').then(c => c.Oops) },
    //         { path: 'access', loadComponent: () => import('@/pages/auth/access').then(c => c.Access) },
    //         { path: 'register', loadComponent: () => import('@/module/usermanagement/registeruser/registeruser').then(c => c.RegisterUserComponent) },
 
    //     ]
    // },
    // =============================
    // 🔑 AUTHENTICATION AREA
    // =============================
    {
        path: 'auth',
        component: AuthLayout,
        canActivate: [NoAuthGuard],   
        children: [
            { path: 'login', loadComponent: () => import('@/pages/auth/login').then(c => c.Login) },
            { path: 'verification', loadComponent: () => import('@/pages/auth/verification').then(c => c.Verification) },
            { path: 'forgot-password', loadComponent: () => import('@/pages/auth/forgotpassword').then(c => c.ForgotPassword) },
            { path: 'new-password', loadComponent: () => import('@/pages/auth/newpassword').then(c => c.NewPassword) },
            { path: 'lock-screen', loadComponent: () => import('@/pages/auth/lockscreen').then(c => c.LockScreen) },
            { path: 'reset-password', loadComponent: () => import('@/pages/auth/resetpassword').then(c => c.ResetPassword) }
        ]
    },

    // =============================
    // ❌ NOT FOUND
    // =============================
    { path: 'notfound', component: Notfound },

    { path: '**', redirectTo: 'notfound' }
];
