import {IUser} from './IUser';

export interface IPost{
  index: number;
  image: string;
  user: IUser;
  state?: string;
  country: string;
}
  
export interface IPostList{
  posts: IPost[];
}
