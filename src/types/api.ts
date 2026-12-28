interface ApiResponse<T>{
  status :number ;
  message: string ;
  Data: T
}

export type {
  ApiResponse
}