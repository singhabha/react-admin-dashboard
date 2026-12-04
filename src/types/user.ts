export interface Company{
    name: string;
    title: string;
    department: string;
}
export interface User {
    id: number,
    firstName : string,
    lastName : string,
    email : string,
    username: string,
    role: 'admin' | 'moderator'| 'user',
    company: Company,
    gender: 'male' | 'female',
    age : number,
    phone: string,
    image : string
}