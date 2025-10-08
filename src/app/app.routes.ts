import { Routes } from '@angular/router';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { Users } from './components/pages/users/users';
import { Transactions } from './components/pages/transactions/transactions';

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'users', component: Users },
    { path: 'transactions', component: Transactions}
];
