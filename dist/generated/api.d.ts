import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AddonInput, Attendance, AttendanceInput, AttendanceSettings, AttendanceSettingsInput, AttendanceUpdate, AuthResult, BackdoorInput, BackdoorResult, DashboardSummary, Employee, EmployeeInput, EmployeeUpdate, Equipment, EquipmentInput, EquipmentUpdate, Expense, ExpenseInput, HealthStatus, ListAttendanceParams, ListPayrollParams, LoginInput, Payroll, PayrollInput, PayrollUpdate, Subscription, SubscriptionInput, User } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getLoginUrl: () => string;
/**
 * @summary Login user
 */
export declare const login: (loginInput: LoginInput, options?: RequestInit) => Promise<AuthResult>;
export declare const getLoginMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export type LoginMutationResult = NonNullable<Awaited<ReturnType<typeof login>>>;
export type LoginMutationBody = BodyType<LoginInput>;
export type LoginMutationError = ErrorType<void>;
/**
* @summary Login user
*/
export declare const useLogin: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export declare const getLogoutUrl: () => string;
/**
 * @summary Logout user
 */
export declare const logout: (options?: RequestInit) => Promise<void>;
export declare const getLogoutMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export type LogoutMutationResult = NonNullable<Awaited<ReturnType<typeof logout>>>;
export type LogoutMutationError = ErrorType<unknown>;
/**
* @summary Logout user
*/
export declare const useLogout: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof logout>>, TError, void, TContext>;
export declare const getGetMeUrl: () => string;
/**
 * @summary Get current user
 */
export declare const getMe: (options?: RequestInit) => Promise<User>;
export declare const getGetMeQueryKey: () => readonly ["/api/auth/me"];
export declare const getGetMeQueryOptions: <TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMeQueryResult = NonNullable<Awaited<ReturnType<typeof getMe>>>;
export type GetMeQueryError = ErrorType<unknown>;
/**
 * @summary Get current user
 */
export declare function useGetMe<TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetDashboardSummaryUrl: () => string;
/**
 * @summary Get dashboard summary stats
 */
export declare const getDashboardSummary: (options?: RequestInit) => Promise<DashboardSummary>;
export declare const getGetDashboardSummaryQueryKey: () => readonly ["/api/dashboard/summary"];
export declare const getGetDashboardSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardSummary>>>;
export type GetDashboardSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard summary stats
 */
export declare function useGetDashboardSummary<TData = Awaited<ReturnType<typeof getDashboardSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListEmployeesUrl: () => string;
/**
 * @summary List all employees
 */
export declare const listEmployees: (options?: RequestInit) => Promise<Employee[]>;
export declare const getListEmployeesQueryKey: () => readonly ["/api/employees"];
export declare const getListEmployeesQueryOptions: <TData = Awaited<ReturnType<typeof listEmployees>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEmployees>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listEmployees>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListEmployeesQueryResult = NonNullable<Awaited<ReturnType<typeof listEmployees>>>;
export type ListEmployeesQueryError = ErrorType<unknown>;
/**
 * @summary List all employees
 */
export declare function useListEmployees<TData = Awaited<ReturnType<typeof listEmployees>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEmployees>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateEmployeeUrl: () => string;
/**
 * @summary Create a new employee
 */
export declare const createEmployee: (employeeInput: EmployeeInput, options?: RequestInit) => Promise<Employee>;
export declare const getCreateEmployeeMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEmployee>>, TError, {
        data: BodyType<EmployeeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createEmployee>>, TError, {
    data: BodyType<EmployeeInput>;
}, TContext>;
export type CreateEmployeeMutationResult = NonNullable<Awaited<ReturnType<typeof createEmployee>>>;
export type CreateEmployeeMutationBody = BodyType<EmployeeInput>;
export type CreateEmployeeMutationError = ErrorType<void>;
/**
* @summary Create a new employee
*/
export declare const useCreateEmployee: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEmployee>>, TError, {
        data: BodyType<EmployeeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createEmployee>>, TError, {
    data: BodyType<EmployeeInput>;
}, TContext>;
export declare const getGetEmployeeUrl: (id: number) => string;
/**
 * @summary Get employee by ID
 */
export declare const getEmployee: (id: number, options?: RequestInit) => Promise<Employee>;
export declare const getGetEmployeeQueryKey: (id: number) => readonly [`/api/employees/${number}`];
export declare const getGetEmployeeQueryOptions: <TData = Awaited<ReturnType<typeof getEmployee>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getEmployee>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getEmployee>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetEmployeeQueryResult = NonNullable<Awaited<ReturnType<typeof getEmployee>>>;
export type GetEmployeeQueryError = ErrorType<unknown>;
/**
 * @summary Get employee by ID
 */
export declare function useGetEmployee<TData = Awaited<ReturnType<typeof getEmployee>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getEmployee>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateEmployeeUrl: (id: number) => string;
/**
 * @summary Update employee
 */
export declare const updateEmployee: (id: number, employeeUpdate: EmployeeUpdate, options?: RequestInit) => Promise<Employee>;
export declare const getUpdateEmployeeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEmployee>>, TError, {
        id: number;
        data: BodyType<EmployeeUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateEmployee>>, TError, {
    id: number;
    data: BodyType<EmployeeUpdate>;
}, TContext>;
export type UpdateEmployeeMutationResult = NonNullable<Awaited<ReturnType<typeof updateEmployee>>>;
export type UpdateEmployeeMutationBody = BodyType<EmployeeUpdate>;
export type UpdateEmployeeMutationError = ErrorType<unknown>;
/**
* @summary Update employee
*/
export declare const useUpdateEmployee: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEmployee>>, TError, {
        id: number;
        data: BodyType<EmployeeUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateEmployee>>, TError, {
    id: number;
    data: BodyType<EmployeeUpdate>;
}, TContext>;
export declare const getDeleteEmployeeUrl: (id: number) => string;
/**
 * @summary Delete employee
 */
export declare const deleteEmployee: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteEmployeeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteEmployee>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteEmployee>>, TError, {
    id: number;
}, TContext>;
export type DeleteEmployeeMutationResult = NonNullable<Awaited<ReturnType<typeof deleteEmployee>>>;
export type DeleteEmployeeMutationError = ErrorType<unknown>;
/**
* @summary Delete employee
*/
export declare const useDeleteEmployee: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteEmployee>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteEmployee>>, TError, {
    id: number;
}, TContext>;
export declare const getListAttendanceUrl: (params?: ListAttendanceParams) => string;
/**
 * @summary List attendance records
 */
export declare const listAttendance: (params?: ListAttendanceParams, options?: RequestInit) => Promise<Attendance[]>;
export declare const getListAttendanceQueryKey: (params?: ListAttendanceParams) => readonly ["/api/attendance", ...ListAttendanceParams[]];
export declare const getListAttendanceQueryOptions: <TData = Awaited<ReturnType<typeof listAttendance>>, TError = ErrorType<unknown>>(params?: ListAttendanceParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAttendance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAttendance>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAttendanceQueryResult = NonNullable<Awaited<ReturnType<typeof listAttendance>>>;
export type ListAttendanceQueryError = ErrorType<unknown>;
/**
 * @summary List attendance records
 */
export declare function useListAttendance<TData = Awaited<ReturnType<typeof listAttendance>>, TError = ErrorType<unknown>>(params?: ListAttendanceParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAttendance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getRecordAttendanceUrl: () => string;
/**
 * @summary Record attendance
 */
export declare const recordAttendance: (attendanceInput: AttendanceInput, options?: RequestInit) => Promise<Attendance>;
export declare const getRecordAttendanceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordAttendance>>, TError, {
        data: BodyType<AttendanceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof recordAttendance>>, TError, {
    data: BodyType<AttendanceInput>;
}, TContext>;
export type RecordAttendanceMutationResult = NonNullable<Awaited<ReturnType<typeof recordAttendance>>>;
export type RecordAttendanceMutationBody = BodyType<AttendanceInput>;
export type RecordAttendanceMutationError = ErrorType<unknown>;
/**
* @summary Record attendance
*/
export declare const useRecordAttendance: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof recordAttendance>>, TError, {
        data: BodyType<AttendanceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof recordAttendance>>, TError, {
    data: BodyType<AttendanceInput>;
}, TContext>;
export declare const getUpdateAttendanceUrl: (id: number) => string;
/**
 * @summary Update attendance record
 */
export declare const updateAttendance: (id: number, attendanceUpdate: AttendanceUpdate, options?: RequestInit) => Promise<Attendance>;
export declare const getUpdateAttendanceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAttendance>>, TError, {
        id: number;
        data: BodyType<AttendanceUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateAttendance>>, TError, {
    id: number;
    data: BodyType<AttendanceUpdate>;
}, TContext>;
export type UpdateAttendanceMutationResult = NonNullable<Awaited<ReturnType<typeof updateAttendance>>>;
export type UpdateAttendanceMutationBody = BodyType<AttendanceUpdate>;
export type UpdateAttendanceMutationError = ErrorType<unknown>;
/**
* @summary Update attendance record
*/
export declare const useUpdateAttendance: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAttendance>>, TError, {
        id: number;
        data: BodyType<AttendanceUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateAttendance>>, TError, {
    id: number;
    data: BodyType<AttendanceUpdate>;
}, TContext>;
export declare const getGetAttendanceSettingsUrl: () => string;
/**
 * @summary Get attendance settings
 */
export declare const getAttendanceSettings: (options?: RequestInit) => Promise<AttendanceSettings>;
export declare const getGetAttendanceSettingsQueryKey: () => readonly ["/api/attendance/settings"];
export declare const getGetAttendanceSettingsQueryOptions: <TData = Awaited<ReturnType<typeof getAttendanceSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAttendanceSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAttendanceSettings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAttendanceSettingsQueryResult = NonNullable<Awaited<ReturnType<typeof getAttendanceSettings>>>;
export type GetAttendanceSettingsQueryError = ErrorType<unknown>;
/**
 * @summary Get attendance settings
 */
export declare function useGetAttendanceSettings<TData = Awaited<ReturnType<typeof getAttendanceSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAttendanceSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSaveAttendanceSettingsUrl: () => string;
/**
 * @summary Save attendance settings
 */
export declare const saveAttendanceSettings: (attendanceSettingsInput: AttendanceSettingsInput, options?: RequestInit) => Promise<AttendanceSettings>;
export declare const getSaveAttendanceSettingsMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof saveAttendanceSettings>>, TError, {
        data: BodyType<AttendanceSettingsInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof saveAttendanceSettings>>, TError, {
    data: BodyType<AttendanceSettingsInput>;
}, TContext>;
export type SaveAttendanceSettingsMutationResult = NonNullable<Awaited<ReturnType<typeof saveAttendanceSettings>>>;
export type SaveAttendanceSettingsMutationBody = BodyType<AttendanceSettingsInput>;
export type SaveAttendanceSettingsMutationError = ErrorType<unknown>;
/**
* @summary Save attendance settings
*/
export declare const useSaveAttendanceSettings: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof saveAttendanceSettings>>, TError, {
        data: BodyType<AttendanceSettingsInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof saveAttendanceSettings>>, TError, {
    data: BodyType<AttendanceSettingsInput>;
}, TContext>;
export declare const getListPayrollUrl: (params?: ListPayrollParams) => string;
/**
 * @summary List payroll records
 */
export declare const listPayroll: (params?: ListPayrollParams, options?: RequestInit) => Promise<Payroll[]>;
export declare const getListPayrollQueryKey: (params?: ListPayrollParams) => readonly ["/api/payroll", ...ListPayrollParams[]];
export declare const getListPayrollQueryOptions: <TData = Awaited<ReturnType<typeof listPayroll>>, TError = ErrorType<unknown>>(params?: ListPayrollParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPayroll>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPayroll>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPayrollQueryResult = NonNullable<Awaited<ReturnType<typeof listPayroll>>>;
export type ListPayrollQueryError = ErrorType<unknown>;
/**
 * @summary List payroll records
 */
export declare function useListPayroll<TData = Awaited<ReturnType<typeof listPayroll>>, TError = ErrorType<unknown>>(params?: ListPayrollParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPayroll>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreatePayrollUrl: () => string;
/**
 * @summary Create or update payroll for employee
 */
export declare const createPayroll: (payrollInput: PayrollInput, options?: RequestInit) => Promise<Payroll>;
export declare const getCreatePayrollMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPayroll>>, TError, {
        data: BodyType<PayrollInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPayroll>>, TError, {
    data: BodyType<PayrollInput>;
}, TContext>;
export type CreatePayrollMutationResult = NonNullable<Awaited<ReturnType<typeof createPayroll>>>;
export type CreatePayrollMutationBody = BodyType<PayrollInput>;
export type CreatePayrollMutationError = ErrorType<unknown>;
/**
* @summary Create or update payroll for employee
*/
export declare const useCreatePayroll: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPayroll>>, TError, {
        data: BodyType<PayrollInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPayroll>>, TError, {
    data: BodyType<PayrollInput>;
}, TContext>;
export declare const getUpdatePayrollUrl: (id: number) => string;
/**
 * @summary Update payroll record
 */
export declare const updatePayroll: (id: number, payrollUpdate: PayrollUpdate, options?: RequestInit) => Promise<Payroll>;
export declare const getUpdatePayrollMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePayroll>>, TError, {
        id: number;
        data: BodyType<PayrollUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updatePayroll>>, TError, {
    id: number;
    data: BodyType<PayrollUpdate>;
}, TContext>;
export type UpdatePayrollMutationResult = NonNullable<Awaited<ReturnType<typeof updatePayroll>>>;
export type UpdatePayrollMutationBody = BodyType<PayrollUpdate>;
export type UpdatePayrollMutationError = ErrorType<unknown>;
/**
* @summary Update payroll record
*/
export declare const useUpdatePayroll: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePayroll>>, TError, {
        id: number;
        data: BodyType<PayrollUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updatePayroll>>, TError, {
    id: number;
    data: BodyType<PayrollUpdate>;
}, TContext>;
export declare const getListExpensesUrl: () => string;
/**
 * @summary List expenses
 */
export declare const listExpenses: (options?: RequestInit) => Promise<Expense[]>;
export declare const getListExpensesQueryKey: () => readonly ["/api/expenses"];
export declare const getListExpensesQueryOptions: <TData = Awaited<ReturnType<typeof listExpenses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListExpensesQueryResult = NonNullable<Awaited<ReturnType<typeof listExpenses>>>;
export type ListExpensesQueryError = ErrorType<unknown>;
/**
 * @summary List expenses
 */
export declare function useListExpenses<TData = Awaited<ReturnType<typeof listExpenses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateExpenseUrl: () => string;
/**
 * @summary Create expense
 */
export declare const createExpense: (expenseInput: ExpenseInput, options?: RequestInit) => Promise<Expense>;
export declare const getCreateExpenseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
        data: BodyType<ExpenseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
    data: BodyType<ExpenseInput>;
}, TContext>;
export type CreateExpenseMutationResult = NonNullable<Awaited<ReturnType<typeof createExpense>>>;
export type CreateExpenseMutationBody = BodyType<ExpenseInput>;
export type CreateExpenseMutationError = ErrorType<unknown>;
/**
* @summary Create expense
*/
export declare const useCreateExpense: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
        data: BodyType<ExpenseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createExpense>>, TError, {
    data: BodyType<ExpenseInput>;
}, TContext>;
export declare const getDeleteExpenseUrl: (id: number) => string;
/**
 * @summary Delete expense
 */
export declare const deleteExpense: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteExpenseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
    id: number;
}, TContext>;
export type DeleteExpenseMutationResult = NonNullable<Awaited<ReturnType<typeof deleteExpense>>>;
export type DeleteExpenseMutationError = ErrorType<unknown>;
/**
* @summary Delete expense
*/
export declare const useDeleteExpense: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteExpense>>, TError, {
    id: number;
}, TContext>;
export declare const getListEquipmentUrl: () => string;
/**
 * @summary List equipment
 */
export declare const listEquipment: (options?: RequestInit) => Promise<Equipment[]>;
export declare const getListEquipmentQueryKey: () => readonly ["/api/equipment"];
export declare const getListEquipmentQueryOptions: <TData = Awaited<ReturnType<typeof listEquipment>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEquipment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listEquipment>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListEquipmentQueryResult = NonNullable<Awaited<ReturnType<typeof listEquipment>>>;
export type ListEquipmentQueryError = ErrorType<unknown>;
/**
 * @summary List equipment
 */
export declare function useListEquipment<TData = Awaited<ReturnType<typeof listEquipment>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listEquipment>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateEquipmentUrl: () => string;
/**
 * @summary Add equipment
 */
export declare const createEquipment: (equipmentInput: EquipmentInput, options?: RequestInit) => Promise<Equipment>;
export declare const getCreateEquipmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEquipment>>, TError, {
        data: BodyType<EquipmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createEquipment>>, TError, {
    data: BodyType<EquipmentInput>;
}, TContext>;
export type CreateEquipmentMutationResult = NonNullable<Awaited<ReturnType<typeof createEquipment>>>;
export type CreateEquipmentMutationBody = BodyType<EquipmentInput>;
export type CreateEquipmentMutationError = ErrorType<unknown>;
/**
* @summary Add equipment
*/
export declare const useCreateEquipment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createEquipment>>, TError, {
        data: BodyType<EquipmentInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createEquipment>>, TError, {
    data: BodyType<EquipmentInput>;
}, TContext>;
export declare const getUpdateEquipmentUrl: (id: number) => string;
/**
 * @summary Update equipment
 */
export declare const updateEquipment: (id: number, equipmentUpdate: EquipmentUpdate, options?: RequestInit) => Promise<Equipment>;
export declare const getUpdateEquipmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEquipment>>, TError, {
        id: number;
        data: BodyType<EquipmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateEquipment>>, TError, {
    id: number;
    data: BodyType<EquipmentUpdate>;
}, TContext>;
export type UpdateEquipmentMutationResult = NonNullable<Awaited<ReturnType<typeof updateEquipment>>>;
export type UpdateEquipmentMutationBody = BodyType<EquipmentUpdate>;
export type UpdateEquipmentMutationError = ErrorType<unknown>;
/**
* @summary Update equipment
*/
export declare const useUpdateEquipment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateEquipment>>, TError, {
        id: number;
        data: BodyType<EquipmentUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateEquipment>>, TError, {
    id: number;
    data: BodyType<EquipmentUpdate>;
}, TContext>;
export declare const getGetSubscriptionUrl: () => string;
/**
 * @summary Get current subscription
 */
export declare const getSubscription: (options?: RequestInit) => Promise<Subscription>;
export declare const getGetSubscriptionQueryKey: () => readonly ["/api/subscription"];
export declare const getGetSubscriptionQueryOptions: <TData = Awaited<ReturnType<typeof getSubscription>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSubscription>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSubscription>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSubscriptionQueryResult = NonNullable<Awaited<ReturnType<typeof getSubscription>>>;
export type GetSubscriptionQueryError = ErrorType<unknown>;
/**
 * @summary Get current subscription
 */
export declare function useGetSubscription<TData = Awaited<ReturnType<typeof getSubscription>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSubscription>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getActivateSubscriptionUrl: () => string;
/**
 * @summary Activate subscription plan
 */
export declare const activateSubscription: (subscriptionInput: SubscriptionInput, options?: RequestInit) => Promise<Subscription>;
export declare const getActivateSubscriptionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof activateSubscription>>, TError, {
        data: BodyType<SubscriptionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof activateSubscription>>, TError, {
    data: BodyType<SubscriptionInput>;
}, TContext>;
export type ActivateSubscriptionMutationResult = NonNullable<Awaited<ReturnType<typeof activateSubscription>>>;
export type ActivateSubscriptionMutationBody = BodyType<SubscriptionInput>;
export type ActivateSubscriptionMutationError = ErrorType<unknown>;
/**
* @summary Activate subscription plan
*/
export declare const useActivateSubscription: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof activateSubscription>>, TError, {
        data: BodyType<SubscriptionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof activateSubscription>>, TError, {
    data: BodyType<SubscriptionInput>;
}, TContext>;
export declare const getUnlockBackdoorUrl: () => string;
/**
 * @summary Unlock backdoor admin panel
 */
export declare const unlockBackdoor: (backdoorInput: BackdoorInput, options?: RequestInit) => Promise<BackdoorResult>;
export declare const getUnlockBackdoorMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unlockBackdoor>>, TError, {
        data: BodyType<BackdoorInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof unlockBackdoor>>, TError, {
    data: BodyType<BackdoorInput>;
}, TContext>;
export type UnlockBackdoorMutationResult = NonNullable<Awaited<ReturnType<typeof unlockBackdoor>>>;
export type UnlockBackdoorMutationBody = BodyType<BackdoorInput>;
export type UnlockBackdoorMutationError = ErrorType<void>;
/**
* @summary Unlock backdoor admin panel
*/
export declare const useUnlockBackdoor: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unlockBackdoor>>, TError, {
        data: BodyType<BackdoorInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof unlockBackdoor>>, TError, {
    data: BodyType<BackdoorInput>;
}, TContext>;
export declare const getPurchaseAddonUrl: () => string;
/**
 * @summary Purchase add-on
 */
export declare const purchaseAddon: (addonInput: AddonInput, options?: RequestInit) => Promise<Subscription>;
export declare const getPurchaseAddonMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof purchaseAddon>>, TError, {
        data: BodyType<AddonInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof purchaseAddon>>, TError, {
    data: BodyType<AddonInput>;
}, TContext>;
export type PurchaseAddonMutationResult = NonNullable<Awaited<ReturnType<typeof purchaseAddon>>>;
export type PurchaseAddonMutationBody = BodyType<AddonInput>;
export type PurchaseAddonMutationError = ErrorType<unknown>;
/**
* @summary Purchase add-on
*/
export declare const usePurchaseAddon: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof purchaseAddon>>, TError, {
        data: BodyType<AddonInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof purchaseAddon>>, TError, {
    data: BodyType<AddonInput>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map