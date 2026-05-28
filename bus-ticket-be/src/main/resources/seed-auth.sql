/*
seed-auth.sql — Reset Auth seed data safely for Bus Ticket System
Database: SQL Server

Mục tiêu:
- Tạo lại roles/users/user_roles chuẩn cho test một cách an toàn (idempotent).
- Không DELETE hay TRUNCATE dữ liệu cũ.
- Dùng UUID đúng architecture hiện tại.

Tài khoản test:
- admin@test.com / 123456
- staff@test.com / 123456
- driver@test.com / 123456
- customer@test.com / 123456
*/

USE [BusTicketDB];
GO

SET XACT_ABORT ON;
BEGIN TRANSACTION;

DECLARE @PasswordHash VARCHAR(255) = '$2a$10$DbRP8UZV92r0mkRFnYXc5efJHlJPOqZ1Ix9cAY0lWWUdRpav/g8c.';
DECLARE @Now DATETIMEOFFSET(6) = SYSDATETIMEOFFSET();

/* =====================================================
   1. Seed roles chuẩn authority-based RBAC
   ===================================================== */
IF NOT EXISTS (SELECT 1 FROM [dbo].[roles] WHERE [name] = 'ADMIN')
    INSERT INTO [dbo].[roles] ([name]) VALUES ('ADMIN');

IF NOT EXISTS (SELECT 1 FROM [dbo].[roles] WHERE [name] = 'STAFF')
    INSERT INTO [dbo].[roles] ([name]) VALUES ('STAFF');

IF NOT EXISTS (SELECT 1 FROM [dbo].[roles] WHERE [name] = 'DRIVER')
    INSERT INTO [dbo].[roles] ([name]) VALUES ('DRIVER');

IF NOT EXISTS (SELECT 1 FROM [dbo].[roles] WHERE [name] = 'CUSTOMER')
    INSERT INTO [dbo].[roles] ([name]) VALUES ('CUSTOMER');

/* =====================================================
   2. Seed users
   ===================================================== */
-- ADMIN
IF NOT EXISTS (SELECT 1 FROM [dbo].[users] WHERE [email] = 'admin@test.com')
    INSERT INTO [dbo].[users] ([id], [created_at], [email], [full_name], [is_active], [password], [phone], [updated_at])
    VALUES ('206dbf75-56c4-587c-9a36-a0774f766956', @Now, 'admin@test.com', N'Quản trị viên hệ thống', 1, @PasswordHash, '0909000001', @Now);
ELSE
    UPDATE [dbo].[users] SET [password] = @PasswordHash WHERE [email] = 'admin@test.com';

-- STAFF
IF NOT EXISTS (SELECT 1 FROM [dbo].[users] WHERE [email] = 'staff@test.com')
    INSERT INTO [dbo].[users] ([id], [created_at], [email], [full_name], [is_active], [password], [phone], [updated_at])
    VALUES ('22866a68-9a2c-56e0-939d-6703cc79cb98', @Now, 'staff@test.com', N'Nhân viên bán vé', 1, @PasswordHash, '0909000002', @Now);
ELSE
    UPDATE [dbo].[users] SET [password] = @PasswordHash WHERE [email] = 'staff@test.com';

-- DRIVER
IF NOT EXISTS (SELECT 1 FROM [dbo].[users] WHERE [email] = 'driver@test.com')
    INSERT INTO [dbo].[users] ([id], [created_at], [email], [full_name], [is_active], [password], [phone], [updated_at])
    VALUES ('4a07e671-1557-5936-84b6-c9500127a796', @Now, 'driver@test.com', N'Tài xế', 1, @PasswordHash, '0909000003', @Now);
ELSE
    UPDATE [dbo].[users] SET [password] = @PasswordHash WHERE [email] = 'driver@test.com';

-- CUSTOMER
IF NOT EXISTS (SELECT 1 FROM [dbo].[users] WHERE [email] = 'customer@test.com')
    INSERT INTO [dbo].[users] ([id], [created_at], [email], [full_name], [is_active], [password], [phone], [updated_at])
    VALUES ('11111111-1111-4111-8111-111111111111', @Now, 'customer@test.com', N'Khách hàng kiểm thử', 1, @PasswordHash, '0909000004', @Now);
ELSE
    UPDATE [dbo].[users] SET [password] = @PasswordHash WHERE [email] = 'customer@test.com';

/* =====================================================
   3. Gán quyền users
   ===================================================== */
DECLARE @RoleId INT;
DECLARE @UserId UNIQUEIDENTIFIER;

-- Gán ADMIN
SELECT @RoleId = [id] FROM [dbo].[roles] WHERE [name] = 'ADMIN';
SET @UserId = '206dbf75-56c4-587c-9a36-a0774f766956';
IF NOT EXISTS (SELECT 1 FROM [dbo].[user_roles] WHERE [user_id] = @UserId AND [role_id] = @RoleId)
    INSERT INTO [dbo].[user_roles] ([user_id], [role_id]) VALUES (@UserId, @RoleId);

-- Gán STAFF
SELECT @RoleId = [id] FROM [dbo].[roles] WHERE [name] = 'STAFF';
SET @UserId = '22866a68-9a2c-56e0-939d-6703cc79cb98';
IF NOT EXISTS (SELECT 1 FROM [dbo].[user_roles] WHERE [user_id] = @UserId AND [role_id] = @RoleId)
    INSERT INTO [dbo].[user_roles] ([user_id], [role_id]) VALUES (@UserId, @RoleId);

-- Gán DRIVER
SELECT @RoleId = [id] FROM [dbo].[roles] WHERE [name] = 'DRIVER';
SET @UserId = '4a07e671-1557-5936-84b6-c9500127a796';
IF NOT EXISTS (SELECT 1 FROM [dbo].[user_roles] WHERE [user_id] = @UserId AND [role_id] = @RoleId)
    INSERT INTO [dbo].[user_roles] ([user_id], [role_id]) VALUES (@UserId, @RoleId);

-- Gán CUSTOMER
SELECT @RoleId = [id] FROM [dbo].[roles] WHERE [name] = 'CUSTOMER';
SET @UserId = '11111111-1111-4111-8111-111111111111';
IF NOT EXISTS (SELECT 1 FROM [dbo].[user_roles] WHERE [user_id] = @UserId AND [role_id] = @RoleId)
    INSERT INTO [dbo].[user_roles] ([user_id], [role_id]) VALUES (@UserId, @RoleId);

COMMIT TRANSACTION;
GO
