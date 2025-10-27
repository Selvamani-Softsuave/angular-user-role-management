// export class User {
//     id:string = '';
//     userId:number = 0;
//     fullName: string = '';
//     emailId: string = '';
//     password: string = '';
//     createdOn: Date | undefined = new Date();
//     createdBy: string | undefined = '';
//     updatedOn: Date | undefined = new Date();
//     updatedBy: string | undefined = '';
//     role:roleEnum = roleEnum.User;
//     isLoggedIn: boolean = false;
//     isActive: boolean = true;
// }
export interface User{
    id: string | null,
    userId:number,
    fullName: string ,
    emailId: string ,
    password: string,
    createdOn: Date | undefined,
    createdBy: string | undefined ,
    updatedOn: Date | undefined ,
    updatedBy: string | undefined,
    role:roleEnum,
    isLoggedIn: boolean ,
    isActive: boolean ,
    profilePhoto:string
}

export enum roleEnum{
    Admin = 0,
    Manager = 1,
    User = 2,
}
