# API Specification --- NestJS RBAC API

**Versi:** 1.0\
**Base URL:** `http://localhost:3000`\
**Dokumentasi Swagger:** `http://localhost:3000/api`\
**Format data:** JSON\
**Autentikasi:** JWT Bearer Token

Dokumentasi ini mencakup endpoint Roles, Permissions, penetapan role
kepada user, dan penetapan permission kepada role berdasarkan controller
dan DTO project.

> Catatan: Endpoint yang dilindungi membutuhkan JWT yang valid. Selain
> itu, user harus mempunyai permission yang sesuai. Endpoint Roles
> menggunakan `role.manage`, sedangkan endpoint Permissions dan Role
> Permissions menggunakan `permission.manage`.
>
> Contoh UUID dan data pada dokumen ini hanya contoh. Ganti dengan ID
> yang benar-benar ada di database. Bentuk response aktual mengikuti
> service dan `TransformResponseInterceptor` pada aplikasi.

------------------------------------------------------------------------

## 1. Autentikasi

Endpoint yang menggunakan `JwtAuthGuard` memerlukan header:

``` http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

Di Postman, pilih **Authorization → Bearer Token**, lalu masukkan token
hasil login.

------------------------------------------------------------------------

## 2. Roles

Endpoint pada bagian ini menggunakan permission `role.manage`.

### 2.1 Membuat Role

-   **Method:** `POST`
-   **Endpoint:** `/roles`
-   **Auth:** Bearer Token

**Request Body**

``` json
{
  "name": "admin",
  "description": "Role administrator",
  "isActive": true
}
```

  ------------------------------------------------------------------------
  Field            Tipe                             Wajib Keterangan
  ---------------- ---------------- --------------------- ----------------
  `name`           string                              Ya Nama role,
                                                          maksimal 100
                                                          karakter

  `description`    string atau null                 Tidak Deskripsi role,
                                                          maksimal 255
                                                          karakter

  `isActive`       boolean                          Tidak Status aktif
                                                          role
  ------------------------------------------------------------------------

### 2.2 Menampilkan Semua Role

-   **Method:** `GET`
-   **Endpoint:** `/roles`
-   **Auth:** Bearer Token

Tidak memerlukan request body.

### 2.3 Menampilkan Detail Role

-   **Method:** `GET`
-   **Endpoint:** `/roles/{id}`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter   Tipe   Keterangan
  ----------- ------ ------------
  `id`        UUID   ID role

Tidak memerlukan request body.

### 2.4 Memperbarui Role

-   **Method:** `PUT`
-   **Endpoint:** `/roles/{id}`
-   **Auth:** Bearer Token

**Request Body**

``` json
{
  "name": "manager",
  "description": "Role pengelola sistem",
  "isActive": true
}
```

Semua field bersifat opsional pada DTO update. Isi hanya field yang
ingin diubah.

### 2.5 Memperbarui Sebagian Data Role

-   **Method:** `PATCH`
-   **Endpoint:** `/roles/{id}`
-   **Auth:** Bearer Token

**Contoh Request Body**

``` json
{
  "description": "Role pengelola operasional"
}
```

### 2.6 Menghapus Role

-   **Method:** `DELETE`
-   **Endpoint:** `/roles/{id}`
-   **Auth:** Bearer Token

Tidak memerlukan request body.

### 2.7 Menampilkan User yang Memiliki Role

-   **Method:** `GET`
-   **Endpoint:** `/roles/{id}/users`
-   **Auth:** Bearer Token

Tidak memerlukan request body.

### 2.8 Menetapkan Role kepada User

-   **Method:** `POST`
-   **Endpoint:** `/roles/{id}/users/{userId}`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter   Tipe   Keterangan
  ----------- ------ -----------------------------
  `id`        UUID   ID role yang akan diberikan
  `userId`    UUID   ID user penerima role

Tidak memerlukan request body karena kedua ID dikirim melalui URL.

### 2.9 Menghapus Role dari User

-   **Method:** `DELETE`
-   **Endpoint:** `/roles/{id}/users/{userId}`
-   **Auth:** Bearer Token

Tidak memerlukan request body.

------------------------------------------------------------------------

## 3. Permissions

Endpoint pada bagian ini menggunakan permission `permission.manage`.

### 3.1 Membuat Permission

-   **Method:** `POST`
-   **Endpoint:** `/permissions`
-   **Auth:** Bearer Token

**Request Body**

``` json
{
  "name": "role.manage",
  "description": "Hak untuk mengelola role",
  "isActive": true
}
```

  ------------------------------------------------------------------------
  Field            Tipe                             Wajib Keterangan
  ---------------- ---------------- --------------------- ----------------
  `name`           string                              Ya Nama permission,
                                                          maksimal 100
                                                          karakter

  `description`    string atau null                 Tidak Deskripsi
                                                          permission,
                                                          maksimal 255
                                                          karakter

  `isActive`       boolean                          Tidak Status aktif
                                                          permission
  ------------------------------------------------------------------------

Contoh nama permission lain: `permission.manage`.

### 3.2 Menampilkan Semua Permission

-   **Method:** `GET`
-   **Endpoint:** `/permissions`
-   **Auth:** Bearer Token

Tidak memerlukan request body.

### 3.3 Menampilkan Detail Permission

-   **Method:** `GET`
-   **Endpoint:** `/permissions/{id}`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter   Tipe   Keterangan
  ----------- ------ ---------------
  `id`        UUID   ID permission

Tidak memerlukan request body.

### 3.4 Memperbarui Permission

-   **Method:** `PUT`
-   **Endpoint:** `/permissions/{id}`
-   **Auth:** Bearer Token

**Request Body**

``` json
{
  "name": "permission.manage",
  "description": "Hak untuk mengelola permission",
  "isActive": true
}
```

Semua field bersifat opsional pada DTO update. Isi hanya field yang
ingin diubah.

### 3.5 Memperbarui Sebagian Data Permission

-   **Method:** `PATCH`
-   **Endpoint:** `/permissions/{id}`
-   **Auth:** Bearer Token

**Contoh Request Body**

``` json
{
  "description": "Hak untuk mengelola data permission"
}
```

### 3.6 Menghapus Permission

-   **Method:** `DELETE`
-   **Endpoint:** `/permissions/{id}`
-   **Auth:** Bearer Token

Tidak memerlukan request body. Penghapusan dilakukan melalui method
service yang digunakan controller.

------------------------------------------------------------------------

## 4. Penetapan Permission kepada Role

Endpoint pada bagian ini menggunakan permission `permission.manage`.

### 4.1 Melihat Permission Milik Role

-   **Method:** `GET`
-   **Endpoint:** `/roles/{roleId}/permissions`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter   Tipe   Keterangan
  ----------- ------ ------------
  `roleId`    UUID   ID role

Tidak memerlukan request body.

### 4.2 Menetapkan Permission kepada Role

-   **Method:** `POST`
-   **Endpoint:** `/roles/{roleId}/permissions`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter   Tipe   Keterangan
  ----------- ------ -----------------------------
  `roleId`    UUID   ID role penerima permission

**Request Body**

``` json
{
  "permissionId": "550e8400-e29b-41d4-a716-446655440000"
}
```

  ------------------------------------------------------------------------
  Field            Tipe                             Wajib Keterangan
  ---------------- ---------------- --------------------- ----------------
  `permissionId`   UUID                                Ya ID permission
                                                          yang akan
                                                          diberikan kepada
                                                          role

  ------------------------------------------------------------------------

### 4.3 Menghapus Permission dari Role

-   **Method:** `DELETE`
-   **Endpoint:** `/roles/{roleId}/permissions/{permissionId}`
-   **Auth:** Bearer Token

**Path Parameter**

  Parameter        Tipe   Keterangan
  ---------------- ------ ---------------------------------
  `roleId`         UUID   ID role
  `permissionId`   UUID   ID permission yang akan dilepas

Tidak memerlukan request body.

------------------------------------------------------------------------

## 5. Ringkasan Endpoint

  ----------------------------------------------------------------------------------------------
  Fitur                   Method                  Endpoint
  ----------------------- ----------------------- ----------------------------------------------
  Membuat role            POST                    `/roles`

  Melihat semua role      GET                     `/roles`

  Melihat detail role     GET                     `/roles/{id}`

  Memperbarui role        PUT                     `/roles/{id}`

  Memperbarui sebagian    PATCH                   `/roles/{id}`
  role                                            

  Menghapus role          DELETE                  `/roles/{id}`

  Melihat user            GET                     `/roles/{id}/users`
  berdasarkan role                                

  Menetapkan role kepada  POST                    `/roles/{id}/users/{userId}`
  user                                            

  Menghapus role dari     DELETE                  `/roles/{id}/users/{userId}`
  user                                            

  Membuat permission      POST                    `/permissions`

  Melihat semua           GET                     `/permissions`
  permission                                      

  Melihat detail          GET                     `/permissions/{id}`
  permission                                      

  Memperbarui permission  PUT                     `/permissions/{id}`

  Memperbarui sebagian    PATCH                   `/permissions/{id}`
  permission                                      

  Menghapus permission    DELETE                  `/permissions/{id}`

  Melihat permission      GET                     `/roles/{roleId}/permissions`
  milik role                                      

  Menetapkan permission   POST                    `/roles/{roleId}/permissions`
  kepada role                                     

  Menghapus permission    DELETE                  `/roles/{roleId}/permissions/{permissionId}`
  dari role                                       
  ----------------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 6. Pengujian Menggunakan Postman

1.  Jalankan aplikasi NestJS.
2.  Login melalui endpoint autentikasi project untuk memperoleh JWT.
3.  Di Postman, masukkan JWT melalui **Authorization → Bearer Token**.
4.  Gunakan endpoint dan contoh request body pada dokumentasi ini.
5.  Klik **Send**, lalu periksa status dan response dari server.

Swagger UI tersedia di `http://localhost:3000/api`. Spesifikasi OpenAPI
JSON tersedia di `http://localhost:3000/api-json` apabila konfigurasi
Swagger pada aplikasi aktif.

**Catatan pengujian:** Jika menerima `401 Unauthorized`, periksa token.
Jika menerima `403 Forbidden`, periksa apakah user memiliki permission
yang diperlukan. Untuk pengujian relasi, pastikan role, user, dan
permission dengan UUID yang digunakan memang sudah tersedia di database.
