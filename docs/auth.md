```
1. DummyJSON (Khuyên dùng)
Hỗ trợ đầy đủ luồng xác thực bằng JWT, bao gồm cả Refresh Token và lấy thông tin User hiện tại.

Đăng nhập: POST [https://dummyjson.com/auth/login](https://dummyjson.com/auth/login)

Body (JSON): { "username": "emilys", "password": "emilyspass", "expiresInMins": 30 }

Response: Trả về thông tin user cùng accessToken và refreshToken.

Lấy thông tin User: GET [https://dummyjson.com/auth/me](https://dummyjson.com/auth/me)

Headers: { "Authorization": "Bearer <token>" }
```
