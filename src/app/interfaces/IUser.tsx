export interface IUser {
    nickname: string;
    state?: string;
    country: string;
}

export interface IUserList{
    users: IUser[];
}