export interface UserProfile {
    id?: string,
    Roles?: string[],
    FirstName?: string,
    LastName?: string,
    Username?: string,
    LoginTime: string | null,
    ImageUrl?: string,
}
