SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;

-- Align GamjaShop.enterprises with original SmolMallDb seed (admin login only).
-- Catalog/member/banner remain on shop_* tables.

IF OBJECT_ID(N'dbo.enterprises', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.enterprises (
        id                   INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_enterprises PRIMARY KEY,
        enterprise_name      NVARCHAR(100) NOT NULL,
        enterprise_nickname  NVARCHAR(100) NULL,
        [password]           NVARCHAR(255) NULL,
        enterprise_level     INT NOT NULL CONSTRAINT DF_enterprises_level DEFAULT (0),
        admin_level          NVARCHAR(20) NOT NULL CONSTRAINT DF_enterprises_admin_level DEFAULT (N'STAFF'),
        name                 NVARCHAR(100) NOT NULL,
        phone                NVARCHAR(30) NULL,
        email                NVARCHAR(200) NULL,
        department           NVARCHAR(100) NULL,
        profile_image_url    NVARCHAR(500) NULL,
        status               NVARCHAR(20) NOT NULL CONSTRAINT DF_enterprises_status DEFAULT (N'ACTIVE'),
        failed_login_count   INT NOT NULL CONSTRAINT DF_enterprises_failed_login_count DEFAULT (0),
        locked_until         DATETIME2(0) NULL,
        password_changed_at  DATETIME2(0) NULL,
        last_login_at        DATETIME2(0) NULL,
        last_login_ip        NVARCHAR(64) NULL,
        memo                 NVARCHAR(500) NULL,
        created_at           DATETIME2(0) NOT NULL CONSTRAINT DF_enterprises_created_at DEFAULT (SYSUTCDATETIME()),
        updated_at           DATETIME2(0) NOT NULL CONSTRAINT DF_enterprises_updated_at DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT UQ_enterprises_enterprise_name UNIQUE (enterprise_name)
    );
    CREATE NONCLUSTERED INDEX IX_enterprises_status_level ON dbo.enterprises(status, admin_level);
END
GO

-- Original SmolMallDb seed accounts
MERGE dbo.enterprises AS t
USING (VALUES
    (N'superadmin', N'슈퍼관리자', N'123456', 0, N'SUPER', N'슈퍼관리자', N'ACTIVE'),
    (N'developer',  N'개발자',     N'654321', 0, N'DEVELOPER', N'개발자', N'ACTIVE'),
    (N'admin',      N'쇼핑몰관리자', N'admin123', 0, N'SUPER', N'관리자', N'ACTIVE')
) AS s(enterprise_name, enterprise_nickname, [password], enterprise_level, admin_level, name, status)
ON t.enterprise_name = s.enterprise_name
WHEN MATCHED THEN UPDATE SET
    t.enterprise_nickname = s.enterprise_nickname,
    t.[password] = s.[password],
    t.enterprise_level = s.enterprise_level,
    t.admin_level = s.admin_level,
    t.name = s.name,
    t.status = s.status,
    t.updated_at = SYSUTCDATETIME()
WHEN NOT MATCHED THEN INSERT
    (enterprise_name, enterprise_nickname, [password], enterprise_level, admin_level, name, status, created_at, updated_at)
VALUES
    (s.enterprise_name, s.enterprise_nickname, s.[password], s.enterprise_level, s.admin_level, s.name, s.status, SYSUTCDATETIME(), SYSUTCDATETIME());
GO

SELECT id, enterprise_name, [password], enterprise_level, admin_level, status FROM dbo.enterprises ORDER BY id;
GO
