export enum ErrorCodes {
    UnknownError = 10000,
    ValidationError = 11000,

    EmployeeAlreadyexists = 12000,
    EmployeeNotFound = 12010,
    EmployeeInvalidPassword = 12020,
    NotEnoughPermission = 12030,

    ProductAlreadyexists = 14000,
    ProductNotFound = 14010,

    BranchAlreadyexists = 15000,
    BranchNotFound = 15010,

    ClientAlreadyexists = 15000,
    ClientNotFound = 15010,

    RoleAlreadyexists = 15000,
    RoleNotFound = 15010,

    OrganizationAlreadyexists = 16000,
    OrganizationNotFound = 16010,

    CashAdvanceAlreadyexists = 17000,
    CashAdvanceNotFound = 17010,

    CategoryAlreadyexists = 17000,
    CategoryNotFound = 17010,
}