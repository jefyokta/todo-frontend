
export type ServerResponse<TData = any,TError = {}> = {
    success:boolean,
    data:TData,
    message:string,
    errors:TError

}

export type User = {
    name:string,
    email:string
}


export type AuthenticationResult = {
    access_token:string,
    user:User
}

export type Todo = {
    title:string,
    descriptions:string,
    is_done:boolean,
    id:number
}
export type PaginationLinks = {
  url: string | null
  label: string
  page: number | null
  active: boolean
}

export type Pagination<T> = {
  current_page: number
  data: T[]
  first_page_url: string
  from: number | null
  last_page: number
  last_page_url: string
  links: PaginationLinks[]
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number | null
  total: number
}
